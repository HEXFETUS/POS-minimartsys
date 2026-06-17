import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();

router.use(authenticate);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const { search, category_id, page = "1", limit = "50" } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    let sql = `SELECT p.*, c.name as category_name, s.company_name as supplier_name
               FROM products p
               LEFT JOIN categories c ON p.category_id = c.id
               LEFT JOIN suppliers s ON p.supplier_id = s.id
               WHERE 1=1`;
    const params: (string | number)[] = [];
    let paramIndex = 1;
    if (search) {
      sql += ` AND (p.name ILIKE $${paramIndex} OR p.sku ILIKE $${paramIndex} OR p.barcode ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    if (category_id) {
      sql += ` AND p.category_id = $${paramIndex}`;
      params.push(category_id as string);
      paramIndex++;
    }
    sql += ` ORDER BY p.name LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(parseInt(limit as string), offset);
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Products fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT p.*, c.name as category_name, s.company_name as supplier_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN suppliers s ON p.supplier_id = s.id
       WHERE p.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Product fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { sku, barcode, category_id, supplier_id, name, description, cost_price, selling_price, reorder_level, unit, image_url } = req.body;
    const result = await query(
      `INSERT INTO products (sku, barcode, category_id, supplier_id, name, description, cost_price, selling_price, reorder_level, unit, image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [sku, barcode || "", category_id, supplier_id, name, description || "", cost_price, selling_price, reorder_level || 0, unit || "pcs", image_url || ""]
    );
    // Auto-create inventory record
    await query("INSERT INTO inventory (product_id, quantity) VALUES ($1, 0) ON CONFLICT DO NOTHING", [result.rows[0].id]);
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    if (error.code === "23505") return res.status(409).json({ error: "SKU already exists" });
    console.error("Product create error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { sku, barcode, category_id, supplier_id, name, description, cost_price, selling_price, reorder_level, unit, image_url, status } = req.body;
    const result = await query(
      `UPDATE products SET sku=$1, barcode=$2, category_id=$3, supplier_id=$4, name=$5, description=$6,
       cost_price=$7, selling_price=$8, reorder_level=$9, unit=$10, image_url=$11, status=$12, updated_at=NOW()
       WHERE id=$13 RETURNING *`,
      [sku, barcode, category_id, supplier_id, name, description, cost_price, selling_price, reorder_level, unit, image_url, status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Product update error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM products WHERE id = $1", [req.params.id]);
    res.json({ message: "Product deleted" });
  } catch (error) {
    console.error("Product delete error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;