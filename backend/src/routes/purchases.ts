import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query, getClient } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT po.*, s.company_name as supplier_name
       FROM purchase_orders po
       JOIN suppliers s ON po.supplier_id = s.id
       ORDER BY po.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { supplier_id, expected_date, items } = req.body;
    const poResult = await query(
      "SELECT COALESCE(MAX(po_number::integer), 0) + 1 as next FROM purchase_orders WHERE po_number ~ '^[0-9]+$'"
    );
    const poNumber = String(poResult.rows[0].next).padStart(6, '0');

    let totalAmount = 0;
    if (items) {
      for (const item of items) {
        totalAmount += item.qty * item.cost;
      }
    }

    const result = await query(
      `INSERT INTO purchase_orders (po_number, supplier_id, expected_date, total_amount)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [poNumber, supplier_id, expected_date || null, totalAmount]
    );
    const poId = result.rows[0].id;

    if (items) {
      for (const item of items) {
        await query(
          "INSERT INTO purchase_order_items (purchase_order_id, product_id, qty, cost, subtotal) VALUES ($1,$2,$3,$4,$5)",
          [poId, item.product_id, item.qty, item.cost, item.qty * item.cost]
        );
      }
    }

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id/status", async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const result = await query("UPDATE purchase_orders SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *",
      [status, req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "PO not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Receiving
router.get("/receiving", async (req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT r.*, po.po_number, u.name as received_by_name
       FROM receiving r
       JOIN purchase_orders po ON r.purchase_order_id = po.id
       JOIN users u ON r.received_by = u.id
       ORDER BY r.received_date DESC`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/receiving", async (req: AuthRequest, res: Response) => {
  const client = await getClient();
  try {
    await client.query("BEGIN");
    const { purchase_order_id, notes } = req.body;
    await client.query(
      "INSERT INTO receiving (purchase_order_id, received_by, notes) VALUES ($1,$2,$3)",
      [purchase_order_id, req.userId, notes || ""]
    );
    await client.query("UPDATE purchase_orders SET status='received', updated_at=NOW() WHERE id=$1", [purchase_order_id]);

    const items = await client.query(
      "SELECT product_id, qty FROM purchase_order_items WHERE purchase_order_id = $1",
      [purchase_order_id]
    );
    for (const item of items.rows) {
      await client.query(
        "UPDATE inventory SET quantity = quantity + $1 WHERE product_id = $2",
        [item.qty, item.product_id]
      );
      await client.query(
        "INSERT INTO stock_movements (product_id, movement_type, quantity, reference_no, remarks, created_by) VALUES ($1,'in',$2,$3,$4,$5)",
        [item.product_id, item.qty, `PO-${purchase_order_id}`, `Received PO`, req.userId]
      );
    }
    await client.query("COMMIT");
    res.status(201).json({ message: "Receiving completed" });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: "Internal server error" });
  } finally {
    client.release();
  }
});

export default router;