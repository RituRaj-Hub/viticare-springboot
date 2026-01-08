import Razorpay from 'razorpay';
import Booking from '../models/Booking.js';

// Check if demo mode is enabled (no Razorpay keys = demo mode)
const DEMO_MODE = !process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET;

let razorpay = null;
if (!DEMO_MODE) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

export const createOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({ message: 'Payment already completed' });
    }

    // DEMO MODE: Return demo order without Razorpay
    if (DEMO_MODE) {
      const demoOrderId = `demo_order_${bookingId}_${Date.now()}`;
      booking.razorpayOrderId = demoOrderId;
      await booking.save();

      return res.json({
        success: true,
        demo: true,
        order: {
          id: demoOrderId,
          amount: booking.amount * 100,
          currency: 'INR',
          key: 'demo_key',
        },
      });
    }

    // REAL PAYMENT MODE: Use Razorpay
    const options = {
      amount: booking.amount * 100, // Amount in paise
      currency: 'INR',
      receipt: `booking_${bookingId}`,
      notes: {
        bookingId: bookingId.toString(),
        userId: booking.userId.toString(),
      },
    };

    const order = await razorpay.orders.create(options);

    // Update booking with order ID
    booking.razorpayOrderId = order.id;
    await booking.save();

    res.json({
      success: true,
      demo: false,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        key: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // DEMO MODE: Auto-verify demo payments
    if (DEMO_MODE || razorpay_order_id?.startsWith('demo_order_')) {
      booking.paymentStatus = 'completed';
      booking.razorpayPaymentId = razorpay_payment_id || `demo_payment_${Date.now()}`;
      booking.paymentId = razorpay_payment_id || `demo_payment_${Date.now()}`;
      await booking.save();

      return res.json({
        success: true,
        message: 'Demo payment verified successfully',
        demo: true,
      });
    }

    // REAL PAYMENT MODE: Verify with Razorpay
    const crypto = await import('crypto');
    const generated_signature = crypto.default
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    booking.paymentStatus = 'completed';
    booking.razorpayPaymentId = razorpay_payment_id;
    booking.paymentId = razorpay_payment_id;
    await booking.save();

    res.json({
      success: true,
      message: 'Payment verified successfully',
      demo: false,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Demo payment endpoint (skip Razorpay completely)
export const demoPayment = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({ message: 'Payment already completed' });
    }

    // Mark as paid in demo mode
    booking.paymentStatus = 'completed';
    booking.razorpayOrderId = `demo_order_${bookingId}_${Date.now()}`;
    booking.razorpayPaymentId = `demo_payment_${Date.now()}`;
    booking.paymentId = `demo_payment_${Date.now()}`;
    await booking.save();

    res.json({
      success: true,
      message: 'Demo payment completed successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

