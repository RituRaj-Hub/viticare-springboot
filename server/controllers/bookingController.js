import Booking from '../models/Booking.js';
import Slot from '../models/Slot.js';
import User from '../models/User.js';
import { sendClientEmail, sendMentorEmail, sendAdminEmail } from '../emails/emailService.js';

export const createBooking = async (req, res) => {
  try {
    const { slotId, sessionType, venue, meetingLink } = req.body;
    const userId = req.user._id;

    // Get slot
    const slot = await Slot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    // Check if slot is full
    if (slot.bookedCount >= slot.limit) {
      return res.status(400).json({ message: 'Slot is full' });
    }

    // Check if user already booked this slot
    const existingBooking = await Booking.findOne({ userId, slotId });
    if (existingBooking) {
      return res.status(400).json({ message: 'You have already booked this slot' });
    }

    // Create booking
    const booking = await Booking.create({
      userId,
      slotId,
      mentorId: slot.mentorId,
      date: slot.date,
      time: slot.time,
      sessionType,
      venue: sessionType === 'offline' ? venue : '',
      meetingLink: sessionType === 'online' ? meetingLink : '',
      paymentStatus: 'pending',
      amount: 99,
    });

    res.status(201).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const confirmPayment = async (req, res) => {
  try {
    const { bookingId, razorpayOrderId, razorpayPaymentId, paymentId } = req.body;

    const booking = await Booking.findById(bookingId).populate('userId').populate('slotId');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Update booking
    booking.paymentStatus = 'completed';
    booking.razorpayOrderId = razorpayOrderId;
    booking.razorpayPaymentId = razorpayPaymentId;
    booking.paymentId = paymentId;
    await booking.save();

    // Update slot booked count
    const slot = await Slot.findById(booking.slotId._id || booking.slotId);
    if (slot) {
      slot.bookedCount += 1;
      await slot.save();
    }

    // Get user
    const user = await User.findById(booking.userId._id);

    // Send emails
    await sendClientEmail(booking, user);
    await sendMentorEmail(booking, user, slot);
    await sendAdminEmail(booking, user, slot);

    res.json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('slotId')
      .populate('mentorId', 'name email')
      .sort({ date: -1 });

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMentorBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ mentorId: req.user._id })
      .populate('userId', 'name email phone city')
      .populate('slotId')
      .sort({ date: -1 });

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('userId', 'name email phone city')
      .populate('mentorId', 'name email')
      .populate('slotId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const { date, time, sessionType, venue, meetingLink, paymentStatus, amount } = req.body;
    
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (date) booking.date = date;
    if (time) booking.time = time;
    if (sessionType) booking.sessionType = sessionType;
    if (venue !== undefined) booking.venue = venue;
    if (meetingLink !== undefined) booking.meetingLink = meetingLink;
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    if (amount) booking.amount = amount;

    await booking.save();

    const updatedBooking = await Booking.findById(req.params.id)
      .populate('userId', 'name email phone city')
      .populate('mentorId', 'name email')
      .populate('slotId');

    res.json({
      success: true,
      booking: updatedBooking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // If payment is completed, prevent deletion
    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({ 
        message: 'Cannot delete completed booking. Please cancel it instead.' 
      });
    }

    // Update slot booked count if payment was completed
    if (booking.paymentStatus === 'completed') {
      const slot = await Slot.findById(booking.slotId);
      if (slot && slot.bookedCount > 0) {
        slot.bookedCount -= 1;
        await slot.save();
      }
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Booking deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

