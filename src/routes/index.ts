// Store your application's routes and their handlers.
import { Router } from "express";
import { bookingRouter } from "./booking.routes.ts";
import { authRouter } from "./auth.routes.ts";


export const router = Router()

// Register all routes 
router.use('/auth', authRouter)
router.use('/bookings', bookingRouter)
