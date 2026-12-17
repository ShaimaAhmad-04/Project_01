import type { Request, Response } from 'express';
import { createBooking, getAllBookings, getBookingById, updateBooking } from '../services/booking.services';
import { error } from 'node:console';
import type { Booking } from '../interfaces/booking.interface';


export const getAll = async (req: Request, res: Response) => {
    const bookings = await getAllBookings()

    res.status(200).json(bookings.rows)
};

export const getById = async (req: Request, res: Response) => {
    const id = req.params.id
    const bookings = await getBookingById(id)

    if (!bookings.rows.length) {
        res.status(404).json({ message: 'No booking found' })
    }
    res.status(200).json(bookings.rows)
};
export const create = async (req: Request, res: Response) => {

    const body = req.body as Booking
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
