import bcrypt from "bcryptjs";
import { query, testConnection } from "../db.js";

async function seed() {
  try {
    await testConnection();

    // Generate proper bcrypt hash
    const passwordHash = await bcrypt.hash("admin123", 10);
    console.log("Generated hash:", passwordHash);

    // Overwrite or insert admin user
    const roleResult = await query("SELECT id FROM roles WHERE name = 'admin'");
    const adminRoleId = roleResult.rows[0].id;

    await query(
      `INSERT INTO users (role_id, employee_no, name, email, password_hash, status)
       VALUES ($1, 'ADM-001', 'System Admin', 'admin@minimart.com', $2, TRUE)
       ON CONFLICT (email)
       DO UPDATE SET password_hash = $2, status = TRUE`,
      [adminRoleId, passwordHash]
    );

    console.log("Admin user ready: admin@minimart.com / admin123");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();