import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Slot from '../models/Slot.js';
import User from '../models/User.js';

dotenv.config();

const createTestSlots = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/viticare');

    // Find mentor user
    const mentor = await User.findOne({ role: 'mentor' });
    if (!mentor) {
      console.log('❌ No mentor user found. Please run: npm run create-users');
      process.exit(1);
    }

    // Create test slots for next 7 days
    const slots = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      // Create 3 slots per day (10 AM, 2 PM, 6 PM)
      const times = ['10:00 AM', '2:00 PM', '6:00 PM'];
      
      for (const time of times) {
        const existingSlot = await Slot.findOne({ date, time, mentorId: mentor._id });
        if (!existingSlot) {
          const slot = await Slot.create({
            date,
            time,
            limit: 15,
            bookedCount: 0,
            mentorId: mentor._id,
            sessionType: i % 2 === 0 ? 'online' : 'offline',
            venue: i % 2 === 0 ? '' : 'VitiCare Healing Center, Mumbai',
            meetingLink: i % 2 === 0 ? 'https://meet.google.com/viticare-session' : '',
            isActive: true,
          });
          slots.push(slot);
        }
      }
    }

    console.log(`✅ Created ${slots.length} test slots for the next 7 days`);
    console.log('📅 Slots available at: 10:00 AM, 2:00 PM, 6:00 PM');
    console.log('🌐 Online and offline sessions mixed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating slots:', error);
    process.exit(1);
  }
};

createTestSlots();

