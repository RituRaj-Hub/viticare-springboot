import Slot from '../models/Slot.js';
import Booking from '../models/Booking.js';

export const createSlot = async (req, res) => {
  try {
    const { date, time, limit, sessionType, venue, meetingLink, mentorId } = req.body;

    // Admin can assign mentorId, otherwise use current user
    const slotMentorId = req.user.role === 'admin' && mentorId ? mentorId : req.user._id;

    const slot = await Slot.create({
      date,
      time,
      limit: limit || 15,
      mentorId: slotMentorId,
      sessionType: sessionType || 'online',
      venue: venue || '',
      meetingLink: meetingLink || '',
    });

    res.status(201).json({
      success: true,
      slot,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query;
    const query = { isActive: true };

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    } else {
      // Only show future slots
      query.date = { $gte: new Date() };
    }

    const slots = await Slot.find(query)
      .populate('mentorId', 'name')
      .sort({ date: 1, time: 1 });

    res.json({
      success: true,
      slots: slots.map(slot => ({
        ...slot.toObject(),
        availableSeats: slot.limit - slot.bookedCount,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSlotById = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id).populate('mentorId', 'name email');
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    res.json({
      success: true,
      slot: {
        ...slot.toObject(),
        availableSeats: slot.limit - slot.bookedCount,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSlot = async (req, res) => {
  try {
    const { mentorId, ...updateData } = req.body;
    
    // Admin can change mentorId, mentors cannot
    if (req.user.role === 'admin' && mentorId) {
      updateData.mentorId = mentorId;
    }

    const slot = await Slot.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    res.json({
      success: true,
      slot,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    // Check if there are bookings
    const bookings = await Booking.find({ slotId: slot._id });
    if (bookings.length > 0) {
      return res.status(400).json({ message: 'Cannot delete slot with existing bookings' });
    }

    await Slot.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Slot deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMentorSlots = async (req, res) => {
  try {
    const slots = await Slot.find({ mentorId: req.user._id })
      .sort({ date: 1, time: 1 });

    res.json({
      success: true,
      slots,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllSlots = async (req, res) => {
  try {
    const slots = await Slot.find()
      .populate('mentorId', 'name email')
      .sort({ date: 1, time: 1 });

    res.json({
      success: true,
      slots: slots.map(slot => ({
        ...slot.toObject(),
        availableSeats: slot.limit - slot.bookedCount,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

