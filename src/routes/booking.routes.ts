import { Router } from 'express';
import { create, getAll, getById, update } from '../controllers/booking.controller.js';

export const bookingRouter  = Router();

bookingRouter.get('/', getAll);
bookingRouter.get('/:id', getById);

bookingRouter.post('/createNew',create)
bookingRouter.put('/update/:id',update)


