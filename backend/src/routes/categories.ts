import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (_req: AuthRequest, res: Response) => {
  try {
    const result = await query("SELECT * FROM categories ORDER BY name");
    res.json(result.rows);
  } catch (error) {
    console.error("Categories fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;
    const result = await query("INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *", [name, description || ""]);
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    if (error.code === "23505") return res.status(409).json({ error: "Category name already exists" });
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, status } = req.body;
    const result = await query("UPDATE categories SET name=$1, description=$2, status=$3, updated_at=NOW() WHERE id=$4 RETURNING *", [name, description, status, req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Category not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM categories WHERE id = $1", [req.params.id]);
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;