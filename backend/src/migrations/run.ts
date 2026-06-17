import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { query, testConnection } from "../db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigrations() {
  try {
    await testConnection();
    console.log("Running migrations...");

    // Read and execute SQL files in order
    const migrationsDir = __dirname;
    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, "utf-8");
      console.log(`Executing ${file}...`);
      await query(sql);
      console.log(`  ✓ ${file} completed`);
    }

    console.log("All migrations completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

runMigrations();