import { Router } from 'express';
import { loginSchema, signupSchema } from '../schemas/user.schema.ts';
import { validate } from '../middlewares/validate.ts';
import { register, login } from '../controllers/auth.controller.ts';

export const authRouter = Router()

authRouter.post('/SignUp', validate( signupSchema), register);
authRouter.post('/Login', validate( loginSchema), login);