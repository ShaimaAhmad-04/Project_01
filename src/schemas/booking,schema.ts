import { z } from "zod";

export const createBookingSchema = z.object({
  customer_name: z.string().min(1),
  title: z.string().min(1),
  date: z.iso.date(),                       // "2026-12-18"
  status: z.enum(["pending", "confirmed", "cancelled"]).default("pending"),
});

export const updateBookingSchema = createBookingSchema.partial();