import express from 'express';
import { router } from './routes/index.ts';
import { Pool } from 'pg';
import dotenv from 'dotenv';
import { errorHandler, notFound } from './middlewares/error-handler.ts';


export const app = express();

//registering to middleware

app.use(express.json());
app.use('/api', router);
app.use(notFound);
app.use(errorHandler);

