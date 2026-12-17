import type { BookingStatus } from "../types/booking-status.ts";

export interface Booking {
    id: string;
    customer_name: string;
    title: string;
    date: string;
    status: BookingStatus;
}