import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query, getClient } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const { page = "1", limit = "50", start_date, end_date } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    let sql = `SELECT s.*, u.name as cashier_name, c.name as customer_name
               FROM sales s
               JOIN users u ON s.cashier_id = u.id
               LEFT JOIN customers c ON s.customer_id = c.id WHERE 1=1`;
    const params: any[] = [];
    let idx = 1;
    if (start_date) { sql += ` AND s.sale_date >= $${idx}`; params.push(start_date); idx++; }
    if (end_date) { sql += ` AND s.sale_date <= $${idx}`; params.push(end_date); idx++; }
    sql += ` ORDER BY s.sale_date DESC LIMIT $${idx} OFFSET $${idx + 1}`;
    params.push(parseInt(limit as string), offset);
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Sales list error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Returns - MUST be defined BEFORE the "/:id" routes so the literal path
// is not captured by the dynamic param matcher.
router.get("/returns", async (_req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT r.*, p.name as product_name, s.invoice_no
       FROM returns r
       JOIN products p ON r.product_id = p.id
       JOIN sales s ON r.sale_id = s.id ORDER BY r.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Returns list error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/returns", async (req: AuthRequest, res: Response) => {
  const client = await getClient();
  try {
    await client.query("BEGIN");
    const { sale_id, product_id, qty, reason } = req.body;
    if (!sale_id || !product_id || !qty || qty <= 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "sale_id, product_id and positive qty are required" });
    }
    const result = await client.query(
      "INSERT INTO returns (sale_id, product_id, qty, reason) VALUES ($1,$2,$3,$4) RETURNING *",
      [sale_id, product_id, qty, reason || ""]
    );
    // Restock inventory
    await client.query(
      "UPDATE inventory SET quantity = quantity + $1 WHERE product_id = $2",
      [qty, product_id]
    );
    await client.query("COMMIT");
    res.status(201).json(result.rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Return create error:", error);
    res.status(500).json({ error: "Internal server error" });
  } finally {
    client.release();
  }
});

router.get("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const sale = await query(
      `SELECT s.*, u.name as cashier_name, c.name as customer_name
       FROM sales s JOIN users u ON s.cashier_id = u.id
       LEFT JOIN customers c ON s.customer_id = c.id WHERE s.id = $1`,
      [req.params.id]
    );
    if (sale.rows.length === 0) return res.status(404).json({ error: "Sale not found" });
    const items = await query(
      `SELECT si.*, p.name as product_name, p.sku
       FROM sale_items si JOIN products p ON si.product_id = p.id WHERE si.sale_id = $1`,
      [req.params.id]
    );
    res.json({ ...sale.rows[0], items: items.rows });
  } catch (error) {
    console.error("Sale fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  const client = await getClient();
  try {
    await client.query("BEGIN");
    const { customer_id, items, discount = 0, tax = 0, payment_method = "cash", amount_paid } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "items array is required" });
    }

    // Generate invoice number
    const invResult = await client.query(
      "SELECT COALESCE(MAX(invoice_no::integer), 0) + 1 as next FROM sales WHERE invoice_no ~ '^[0-9]+$'"
    );
    const invoiceNo = String(invResult.rows[0].next).padStart(6, "0");

    // Calculate totals using server-side prices for trust
    let subtotal = 0;
    for (const item of items) {
      if (!item.product_id || !item.qty || item.qty <= 0) {
        await client.query("ROLLBACK");
        return res.status(400).json({ error: "Each item requires product_id and positive qty" });
      }
      const prod = await client.query(
        "SELECT selling_price FROM products WHERE id = $1",
        [item.product_id]
      );
      if (prod.rows.length === 0) {
        await client.query("ROLLBACK");
        return res.status(400).json({ error: `Product ${item.product_id} not found` });
      }
      item.price = parseFloat(prod.rows[0].selling_price);
      item.subtotal = item.qty * item.price;
      subtotal += item.subtotal;
    }
    const total = subtotal - Number(discount) + Number(tax);
    const paid = amount_paid != null ? Number(amount_paid) : total;

    // Validate payment sufficiency
    if (paid < total) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        error: `Insufficient payment: amount_paid (${paid}) is less than total (${total})`,
      });
    }
    const change = paid - total;

    const saleResult = await client.query(
      `INSERT INTO sales (invoice_no, cashier_id, customer_id, subtotal, discount, tax, total, payment_method, amount_paid, change_amount)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [invoiceNo, req.userId, customer_id || null, subtotal, discount, tax, total, payment_method, paid, change]
    );
    const saleId = saleResult.rows[0].id;

    for (const item of items) {
      await client.query(
        "INSERT INTO sale_items (sale_id, product_id, qty, price, subtotal) VALUES ($1,$2,$3,$4,$5)",
        [saleId, item.product_id, item.qty, item.price, item.subtotal]
      );
      // Deduct from inventory atomically; bail if stock is insufficient
      const upd = await client.query(
        `UPDATE inventory
            SET quantity = quantity - $1,
                reserved_qty = GREATEST(reserved_qty - $1, 0)
          WHERE product_id = $2 AND quantity >= $1`,
        [item.qty, item.product_id]
      );
      if (upd.rowCount === 0) {
        await client.query("ROLLBACK");
        return res.status(409).json({
          error: `Insufficient stock for product ${item.product_id}`,
        });
      }
      // Record movement
      await client.query(
        "INSERT INTO stock_movements (product_id, movement_type, quantity, reference_no, remarks, created_by) VALUES ($1,'out',$2,$3,$4,$5)",
        [item.product_id, item.qty, `INV-${invoiceNo}`, `Sale #${invoiceNo}`, req.userId]
      );
    }

    await client.query("COMMIT");
    const fullSale = await query(
      `SELECT s.*, u.name as cashier_name FROM sales s JOIN users u ON s.cashier_id = u.id WHERE s.id = $1`,
      [saleId]
    );
    res.status(201).json(fullSale.rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Sale create error:", error);
    res.status(500).json({ error: "Internal server error" });
  } finally {
    client.release();
  }
});

export default router;
