import { query, testConnection } from "../db.js";

async function fix() {
  await testConnection();
  await query("ALTER TABLE users ADD COLUMN IF NOT EXISTS refresh_token TEXT");
  console.log("Added refresh_token column to users table");
  process.exit(0);
}
fix();