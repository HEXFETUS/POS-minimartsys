import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in environment variables");
}

const pool = new pg.Pool({
  connectionString: DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: {
    rejectUnauthorized: false,
  },
});

/**
 * Test database connectivity by executing a simple query.
 */
export async function testConnection(): Promise<void> {
  try {
    const client = await pool.connect();
    const result = await client.query("SELECT NOW() AS current_time");
    console.log(
      `Database connected successfully at ${result.rows[0].current_time}`
    );
    client.release();
  } catch (error) {
    console.error("Failed to connect to database:", error);
    throw error;
  }
}

/**
 * Execute a query with optional parameters.
 */
export async function query(
  text: string,
  params?: any[]
): Promise<pg.QueryResult> {
  return pool.query(text, params);
}

/**
 * Get a client from the pool for transactions.
 */
export async function getClient(): Promise<pg.PoolClient> {
  return pool.connect();
}

export default pool;