import type { Response, Request, NextFunction } from "express";
import jwt from "jsonwebtoken";

//express Request has no user in it so we extend user to it to pass it to the next middleware or route handler
declare global {
    namespace Express {
        interface Request {
            user?: string | jwt.JwtPayload;
        }
    }
}   

export function authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Authentication token is required'
        });
    }
    const token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                message: 'Invalid authentication token'
            });
        }
        //decoded is the payload we assigned to the token when we created it,
        // so we can assign it to req.user for use in subsequent middleware or route handlers
        req.user = decoded;
        next();
    });
}