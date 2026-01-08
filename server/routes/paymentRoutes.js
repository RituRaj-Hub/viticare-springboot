import express from 'express';
import { createOrder, verifyPayment, demoPayment } from '../controllers/paymentController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.post('/demo', protect, demoPayment); // Demo payment endpoint

export default router;

