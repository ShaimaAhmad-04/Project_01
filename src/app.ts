import express from 'express';
import { router } from './routes/index.js';
import { Pool } from 'pg';
import dotenv from 'dotenv';


export const app = express();

app.use(express.json());

//registering to middleware
app.use('/api', router);

dotenv.config();

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});
