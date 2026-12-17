import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});
const tables = pool.query("SELECT table_name FROM information_schema.tables")
console.log(tables)