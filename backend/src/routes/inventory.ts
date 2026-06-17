import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query, getClient } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const { low_stock } = req.query;
    let sql = `SELECT i.*, p.sku, p.name as product_name, p.category_id, p.reorder_level, p.unit,
               c.name as category_name
               FROM inventory i
               JOIN products p ON i.product_id = p.id
               LEFT JOIN categories c ON p.category_id = c.id`;
    const params: any[] = [];
    if (low_stock === "true") {
      sql += " WHERE i.quantity <= p.reorder_level";
    }
    sql += " ORDER BY p.name";
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Inventory list error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Stock movements
router.get("/movements", async (req: AuthRequest, res: Response) => {
  try {
    const { product_id, limit = "100" } = req.query;
    let sql = `SELECT sm.*, p.name as product_name, p.sku
               FROM stock_movements sm
               JOIN products p ON sm.product_id = p.id`;
    const params: any[] = [];
    if (product_id) {
      sql += " WHERE sm.product_id = $1";
      params.push(product_id);
    }
    sql += " ORDER BY sm.created_at DESC LIMIT $" + (params.length + 1);
    params.push(parseInt(limit as string));
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Movements list error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/movements", async (req: AuthRequest, res: Response) => {
  const client = await getClient();
  try {
    const { product_id, movement_type, quantity, reference_no, remarks } = req.body;

    if (!product_id || !movement_type || quantity == null) {
      return res
        .status(400)
        .json({ error: "product_id, movement_type and quantity are required" });
    }
    if (!["in", "out", "adjustment", "transfer"].includes(movement_type)) {
      return res.status(400).json({ error: "Invalid movement_type" });
    }
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || (movement_type !== "adjustment" && qty <= 0)) {
      return res.status(400).json({ error: "quantity must be a positive number" });
    }

    await client.query("BEGIN");

    // Ensure inventory row exists so the UPDATE actually affects something
    await client.query(
      "INSERT INTO inventory (product_id, quantity) VALUES ($1, 0) ON CONFLICT (product_id) DO NOTHING",
      [product_id]
    );

    let upd;
    if (movement_type === "in") {
      upd = await client.query(
        "UPDATE inventory SET quantity = quantity + $1 WHERE product_id = $2",
        [qty, product_id]
      );
    } else if (movement_type === "out") {
      upd = await client.query(
        "UPDATE inventory SET quantity = quantity - $1 WHERE product_id = $2 AND quantity >= $1",
        [qty, product_id]
      );
      if (upd.rowCount === 0) {
        await client.query("ROLLBACK");
        return res.status(409).json({ error: "Insufficient stock for this movement" });
      }
    } else if (movement_type === "adjustment") {
      upd = await client.query(
        "UPDATE inventory SET quantity = $1 WHERE product_id = $2",
        [qty, product_id]
      );
    } else {
      // transfer: simple variant just records the movement without changing total stock
      upd = { rowCount: 1 } as any;
    }

    if (upd.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Inventory record not found for product" });
    }

    const result = await client.query(
      `INSERT INTO stock_movements (product_id, movement_type, quantity, reference_no, remarks, created_by)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [product_id, movement_type, qty, reference_no || "", remarks || "", req.userId]
    );

    await client.query("COMMIT");
    res.status(201).json(result.rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Movement create error:", error);
    res.status(500).json({ error: "Internal server error" });
  } finally {
    client.release();
  }
});

export default router;
