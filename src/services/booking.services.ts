import { randomUUID } from "node:crypto";
import { pool } from "../database";
import type { Booking } from "../interfaces/booking.interface";



export async function getAllBookings() {
    //add pagination later
    return await pool.query("select * from bookings;")
}

export async function getBookingById(id: any) {

    return await pool.query(
        `SELECT * FROM bookings WHERE id = $1`,
        [id]
    );
}

export async function createBooking(body: Partial<Omit<Booking, 'id'>>) {
    const id = randomUUID()
    const newBooking = await pool.query(`INSERT INTO  bookings
         (id,customer_name,title,date,status)
          VALUES ($1,$2,$3,$4,$5)
          RETURNING *`,
        [id, body.customer_name, body.title, body.date, body.status])

    return (newBooking.rows)
}

export async function updateBooking(id: any, body: Partial<Omit<Booking, 'id'>>) {
    const updatedBooking = await pool.query(
        `UPDATE bookings
       SET customer_name = COALESCE($1, customer_name),
       title = COALESCE($2, title),
       date = COALESCE($3, date),
       status = COALESCE($4, status)
        WHERE id = $5
         RETURNING *`,
        [body.customer_name ?? null, body.title ?? null, body.date ?? null, body.status ?? null, id]
    );
    return updatedBooking;


}