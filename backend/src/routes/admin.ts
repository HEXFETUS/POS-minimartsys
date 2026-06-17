import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import bcrypt from "bcryptjs";
import { query } from "../db.js";
import { authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();
router.use(authenticate);

// Users
router.get("/users", async (_req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT u.id, u.role_id, u.employee_no, u.name, u.email, u.status, u.created_at, u.updated_at,
              r.name as role_name
       FROM users u JOIN roles r ON u.role_id = r.id ORDER BY u.name`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/users", async (req: AuthRequest, res: Response) => {
  try {
    const { role_id, employee_no, name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await query(
      "INSERT INTO users (role_id, employee_no, name, email, password_hash) VALUES ($1,$2,$3,$4,$5) RETURNING id, role_id, employee_no, name, email, status",
      [role_id, employee_no, name, email, passwordHash]
    );
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    if (error.code === "23505") return res.status(409).json({ error: "Email or employee number already exists" });
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/users/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { role_id, employee_no, name, email, status, password } = req.body;
    let sql = "UPDATE users SET role_id=$1, employee_no=$2, name=$3, email=$4, status=$5, updated_at=NOW()";
    const params: any[] = [role_id, employee_no, name, email, status];
    let idx = 6;
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      sql += `, password_hash=$${idx}`;
      params.push(hash);
      idx++;
    }
    sql += ` WHERE id=$${idx} RETURNING id, role_id, employee_no, name, email, status`;
    params.push(req.params.id);
    const result = await query(sql, params);
    if (result.rows.length === 0) return res.status(404).json({ error: "User not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/users/:id", async (req: AuthRequest, res: Response) => {
  try {
    await query("DELETE FROM users WHERE id = $1", [req.params.id]);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Roles
router.get("/roles", async (_req: AuthRequest, res: Response) => {
  try {
    const roles = await query("SELECT * FROM roles ORDER BY name");
    const permissions = await query("SELECT * FROM permissions ORDER BY module, name");
    const rolePerms = await query("SELECT * FROM role_permissions");
    res.json({ roles: roles.rows, permissions: permissions.rows, rolePermissions: rolePerms.rows });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Audit logs
router.get("/audit-logs", async (req: AuthRequest, res: Response) => {
  try {
    const { page = "1", limit = "50" } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    const result = await query(
      `SELECT al.*, u.name as user_name
       FROM audit_logs al LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC LIMIT $1 OFFSET $2`,
      [parseInt(limit as string), offset]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Settings (return placeholder)
router.get("/settings", async (_req: AuthRequest, res: Response) => {
  res.json({ message: "Settings endpoint" });
});

// Dashboard KPI
router.get("/dashboard", async (_req: AuthRequest, res: Response) => {
  try {
    const todaySales = await query(
      "SELECT COALESCE(SUM(total), 0) as total, COUNT(*)::int as count FROM sales WHERE sale_date >= CURRENT_DATE"
    );
    const weeklySales = await query(
      "SELECT COALESCE(SUM(total), 0) as total FROM sales WHERE sale_date >= CURRENT_DATE - INTERVAL '7 days'"
    );
    const monthlySales = await query(
      "SELECT COALESCE(SUM(total), 0) as total FROM sales WHERE sale_date >= DATE_TRUNC('month', CURRENT_DATE)"
    );
    const totalProducts = await query("SELECT COUNT(*) as count FROM products WHERE status = true");
    const lowStock = await query(
      "SELECT COUNT(*) as count FROM inventory i JOIN products p ON i.product_id = p.id WHERE i.quantity <= p.reorder_level AND i.quantity > 0"
    );
    const outOfStock = await query("SELECT COUNT(*) as count FROM inventory WHERE quantity <= 0");
    const expenses = await query(
      "SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE expense_date >= DATE_TRUNC('month', CURRENT_DATE)"
    );
    const profit = await query(
      `SELECT COALESCE(SUM(si.qty * (si.price - p.cost_price)), 0) as total
       FROM sale_items si JOIN products p ON si.product_id = p.id
       JOIN sales s ON si.sale_id = s.id WHERE s.sale_date >= DATE_TRUNC('month', CURRENT_DATE)`
    );
    const activeCashiers = await query(
      "SELECT COUNT(*) as count FROM users WHERE role_id IN (SELECT id FROM roles WHERE name = 'cashier') AND status = true"
    );

    res.json({
      todaySales: parseFloat(todaySales.rows[0].total),
      weeklySales: parseFloat(weeklySales.rows[0].total),
      monthlySales: parseFloat(monthlySales.rows[0].total),
      totalProducts: parseInt(totalProducts.rows[0].count),
      lowStockItems: parseInt(lowStock.rows[0].count),
      outOfStockItems: parseInt(outOfStock.rows[0].count),
      revenue: parseFloat(monthlySales.rows[0].total),
      profit: parseFloat(profit.rows[0].total),
      expenses: parseFloat(expenses.rows[0].total),
      activeCashiers: parseInt(activeCashiers.rows[0].count),
      pendingDeliveries: 0,
      recentTransactions: todaySales.rows[0].count ?? 0,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;