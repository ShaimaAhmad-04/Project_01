import type { Request, Response } from 'express';
import { createBooking, getAllBookings, getBookingById, updateBooking } from '../services/booking.services.ts';
import type { CreateBooking } from '../schemas/booking.schema.ts';

export const getAll = async (req: Request, res: Response) => {
    const bookings = await getAllBookings()

    return res.status(200).json(bookings.rows)
};

export const getById = async (req: Request, res: Response) => {
    const id = req.params.id
    const bookings = await getBookingById(id)
    return res.status(200).json(bookings.rows)
};
export const create = async (req: Request, res: Response) => {

    const body: CreateBooking = req.body;
    const newBook = await createBooking(body)
    return res.status(201).json({
        message: "New Booking Successfully Created",
        data: newBook
    });
}
export const update = async (req: Request, res: Response) => {
    const updatedBooking = await updateBooking(req.params.id, req.body);

    return res.status(200).json(updatedBooking.rows);
};
