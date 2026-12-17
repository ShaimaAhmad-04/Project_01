import type { BookingStatus } from "../types/booking-status";

export interface Booking {
    id: string;
    customerName: string;
    title: string;
    date: string;
    status: BookingStatus;
}