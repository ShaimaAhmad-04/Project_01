// Store your application's routes and their handlers.
import { Router } from "express";
import { bookingRouter } from "./booking.routes.ts";


export const router = Router()

// Register all routes 
router.use('/bookings', bookingRouter)
