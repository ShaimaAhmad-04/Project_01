import { Router } from 'express';
import { create, getAll, getById, update } from '../controllers/booking.controller.ts';
import { createBookingSchema, updateBookingSchema } from '../schemas/booking.schema.ts';
import { validate } from '../middlewares/validate.ts';

export const bookingRouter  = Router();

bookingRouter.get('/', getAll);
bookingRouter.get('/:id', getById);

bookingRouter.post('/createNew', validate(createBookingSchema), create);
bookingRouter.put('/update/:id', validate(updateBookingSchema), update)


