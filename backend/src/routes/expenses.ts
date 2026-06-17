import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (_req: AuthRequest, res: Response) => {
  try {
    const result = await query("SELECT * FROM expenses ORDER BY expense_date DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { expense_type, description, amount, expense_date } = req.body;
    const result = await query(
      "INSERT INTO expenses (expense_type, description, amount, expense_date) VALUES ($1,$2,$3,$4) RETURNING *",
      [expense_type, description || "", amount, expense_date || new Date().toISOString().split("T")[0]]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM expenses WHERE id = $1", [req.params.id]);
    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;