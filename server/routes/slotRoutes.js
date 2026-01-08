import express from 'express';
import {
  createSlot,
  getAvailableSlots,
  getSlotById,
  updateSlot,
  deleteSlot,
  getMentorSlots,
  getAllSlots,
} from '../controllers/slotController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/available', getAvailableSlots);
router.get('/all', protect, authorize('admin'), getAllSlots);
router.get('/:id', getSlotById);
router.get('/mentor/my-slots', protect, authorize('mentor', 'admin'), getMentorSlots);
router.post('/', protect, authorize('mentor', 'admin'), createSlot);
router.put('/:id', protect, authorize('mentor', 'admin'), updateSlot);
router.delete('/:id', protect, authorize('admin'), deleteSlot);

export default router;

