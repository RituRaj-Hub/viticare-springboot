import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
  },
  time: {
    type: String,
    required: [true, 'Please provide a time'],
  },
  limit: {
    type: Number,
    default: 15,
    max: 15,
  },
  bookedCount: {
    type: Number,
    default: 0,
  },
  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sessionType: {
    type: String,
    enum: ['online', 'offline'],
    default: 'online',
  },
  venue: {
    type: String,
    default: '',
  },
  meetingLink: {
    type: String,
    default: '',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Slot = mongoose.model('Slot', slotSchema);

export default Slot;

