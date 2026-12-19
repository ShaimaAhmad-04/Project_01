import type { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.services.ts";

export const register = async (req: Request, res: Response) => {
    return res.status(201).json(await registerUser(req.body));
};

export const login = async (req: Request, res: Response) => {
    return res.status(200).json(await loginUser(req.body));
};