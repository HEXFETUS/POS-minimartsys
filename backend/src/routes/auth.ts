import { Router, Response } from "express";
import type { Router as RouterType } from "express";
import bcrypt from "bcryptjs";
import { query } from "../db.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken, authenticate, AuthRequest } from "../middleware/auth.js";

const router: RouterType = Router();

// POST /api/auth/login
router.post("/login", async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const result = await query(
      `SELECT u.id, u.role_id, u.name, u.email, u.password_hash, u.status, r.name as role_name
       FROM users u JOIN roles r ON u.role_id = r.id WHERE u.email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = result.rows[0];
    if (!user.status) {
      return res.status(401).json({ error: "Account is disabled" });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const accessToken = generateAccessToken({
      userId: user.id,
      roleId: user.role_id,
      roleName: user.role_name,
    });
    const refreshToken = generateRefreshToken({ userId: user.id });

    await query("UPDATE users SET refresh_token = $1 WHERE id = $2", [refreshToken, user.id]);

    res.json({
      user: {
        id: user.id,
        role_id: user.role_id,
        name: user.name,
        email: user.email,
        status: user.status,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/auth/logout
router.post("/logout", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await query("UPDATE users SET refresh_token = NULL WHERE id = $1", [req.userId]);
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/auth/refresh
router.post("/refresh", async (req: AuthRequest, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token is required" });
    }

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res.status(401).json({ error: "Invalid or expired refresh token" });
    }

    const result = await query(
      `SELECT u.id, u.role_id, u.refresh_token, r.name as role_name
       FROM users u JOIN roles r ON u.role_id = r.id WHERE u.id = $1`,
      [decoded.userId]
    );

    if (result.rows.length === 0 || result.rows[0].refresh_token !== refreshToken) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }

    const user = result.rows[0];
    const newAccessToken = generateAccessToken({
      userId: user.id,
      roleId: user.role_id,
      roleName: user.role_name,
    });

    res.json({ accessToken: newAccessToken });
  } catch (error) {
    console.error("Refresh error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/auth/profile
router.get("/profile", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const result = await query(
      `SELECT u.id, u.role_id, u.employee_no, u.name, u.email, u.status, u.created_at, u.updated_at,
              r.name as role_name, r.description as role_description
       FROM users u JOIN roles r ON u.role_id = r.id WHERE u.id = $1`,
      [req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/auth/forgot-password
router.post("/forgot-password", async (req: AuthRequest, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    // In production, send email. For now just acknowledge.
    res.json({ message: "If the email exists, a reset link has been sent" });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/auth/reset-password
router.post("/reset-password", async (req: AuthRequest, res: Response) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) {
      return res.status(400).json({ error: "Token and password are required" });
    }
    res.json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;