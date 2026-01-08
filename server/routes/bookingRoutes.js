import express from 'express';
import {
  createBooking,
  confirmPayment,
  getUserBookings,
  getMentorBookings,
  getAllBookings,
  updateBooking,
  deleteBooking,
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', protect, createBooking);
router.post('/confirm-payment', protect, confirmPayment);
router.get('/my-bookings', protect, getUserBookings);
router.get('/mentor-bookings', protect, authorize('mentor', 'admin'), getMentorBookings);
router.get('/all', protect, authorize('admin'), getAllBookings);
router.put('/:id', protect, authorize('admin'), updateBooking);
router.delete('/:id', protect, authorize('admin'), deleteBooking);

export default router;

