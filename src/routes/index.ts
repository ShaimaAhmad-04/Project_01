// Store your application's routes and their handlers.
import { Router } from "express";
import { bookingRouter } from "./booking.routes";


export const router = Router()

// Register all routes 
router.use('/bookings', bookingRouter)
