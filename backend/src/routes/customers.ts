import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const { search, page = "1", limit = "50" } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    let sql = "SELECT * FROM customers WHERE 1=1";
    const params: any[] = [];
    let idx = 1;
    if (search) {
      sql += ` AND (name ILIKE $${idx} OR phone ILIKE $${idx} OR email ILIKE $${idx})`;
      params.push(`%${search}%`);
      idx++;
    }
    sql += ` ORDER BY name LIMIT $${idx} OFFSET $${idx + 1}`;
    params.push(parseInt(limit as string), offset);
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { customer_code, name, phone, email, address } = req.body;
    const result = await query(
      "INSERT INTO customers (customer_code, name, phone, email, address) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [customer_code, name, phone || "", email || "", address || ""]
    );
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    if (error.code === "23505") return res.status(409).json({ error: "Customer code already exists" });
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { name, phone, email, address } = req.body;
    const result = await query(
      "UPDATE customers SET name=$1, phone=$2, email=$3, address=$4, updated_at=NOW() WHERE id=$5 RETURNING *",
      [name, phone, email, address, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Customer not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM customers WHERE id = $1", [req.params.id]);
    res.json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;