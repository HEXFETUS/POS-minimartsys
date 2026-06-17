import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

router.get("/", async (_req: AuthRequest, res: Response) => {
  try {
    const result = await query("SELECT * FROM suppliers ORDER BY company_name");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { supplier_code, company_name, contact_person, phone, email, address } = req.body;
    const result = await query(
      "INSERT INTO suppliers (supplier_code, company_name, contact_person, phone, email, address) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [supplier_code, company_name, contact_person || "", phone || "", email || "", address || ""]
    );
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    if (error.code === "23505") return res.status(409).json({ error: "Supplier code already exists" });
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { supplier_code, company_name, contact_person, phone, email, address } = req.body;
    const result = await query(
      "UPDATE suppliers SET supplier_code=$1, company_name=$2, contact_person=$3, phone=$4, email=$5, address=$6, updated_at=NOW() WHERE id=$7 RETURNING *",
      [supplier_code, company_name, contact_person, phone, email, address, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Supplier not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM suppliers WHERE id = $1", [req.params.id]);
    res.json({ message: "Supplier deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;