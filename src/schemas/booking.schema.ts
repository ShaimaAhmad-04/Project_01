import { z } from "zod";
const base = z.object({
  customer_name: z.string().min(1),
  title: z.string().min(1),
  date: z.iso.date(),
  status: z.enum(["pending", "confirmed", "cancelled"]),
});

export const createBookingSchema = base.extend({
  status: base.shape.status.default("pending"),
});
export const updateBookingSchema = base.partial();
export type CreateBooking = z.infer<typeof createBookingSchema>;
export type UpdateBooking = z.infer<typeof updateBookingSchema>;
export type Booking = CreateBooking & { id: string };