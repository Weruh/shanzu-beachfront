import { Router } from 'express';
import { requireAuth, optionalAuth } from '../middleware/authMiddleware.js';
import {
  listBookings,
  createBooking,
  updateBookingStatus,
} from '../services/bookingService.js';

const router = Router();

router.get('/', requireAuth, async (_req, res, next) => {
  try {
    const bookings = await listBookings();
    res.json({ bookings });
  } catch (error) {
    next(error);
  }
});

router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const booking = await createBooking(req.body);
    res.status(201).json({ booking });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.status) {
      updates.status = req.body.status;
    }
    if (req.body.paymentStatus) {
      updates.paymentStatus = req.body.paymentStatus;
    }
    const booking = await updateBookingStatus(req.params.id, updates);
    res.json({ booking });
  } catch (error) {
    next(error);
  }
});

export default router;
