import type z from 'zod';
import { signupSchema, loginSchema } from '../schemas/user.schema.ts';
import { pool } from '../database.ts';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";



export async function registerUser({ email, name, password }: z.infer<typeof signupSchema>) {
    const hash = await bcrypt.hash(password, 10);
    try {
        const { rows } = await pool.query(
            `INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3)
        `,
            [email, name, hash]
        );
        const payload = {
            id: rows[0].id,
            name: rows[0].name,
            isAdmin: rows[0].isadmin
        }
        const token = generateToken(payload);
        return { user: rows[0], token };
    } catch (err: any) {

        throw new Error(`Failed to register user: ${err.message}`);
    }
}
export async function loginUser({ email, password }: z.infer<typeof loginSchema>) {
    // find user by email
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user) {
        throw new Error('User not found');
    }
    // verify password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }
    //create payload to assign to token
    const payload = {
        id: user.id,
        name: user.name,
        isAdmin: user.isadmin
    }
    const token = generateToken(payload);
    return {  token };
}

function generateToken(payload: object) {
    return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '1h' });

}