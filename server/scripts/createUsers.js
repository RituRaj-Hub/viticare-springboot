import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const createInitialUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/viticare');

    // Create Admin User
    const adminExists = await User.findOne({ email: 'admin@viticare.com' });
    if (!adminExists) {
      const adminPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin User',
        email: 'admin@viticare.com',
        phone: '1234567890',
        city: 'Mumbai',
        password: adminPassword,
        role: 'admin',
      });
      console.log('✅ Admin user created: admin@viticare.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create Mentor User
    const mentorExists = await User.findOne({ email: 'mentor@viticare.com' });
    if (!mentorExists) {
      const mentorPassword = await bcrypt.hash('mentor123', 10);
      await User.create({
        name: 'Mentor User',
        email: 'mentor@viticare.com',
        phone: '1234567891',
        city: 'Mumbai',
        password: mentorPassword,
        role: 'mentor',
      });
      console.log('✅ Mentor user created: mentor@viticare.com / mentor123');
    } else {
      console.log('ℹ️  Mentor user already exists');
    }

    console.log('\n✨ Initial users setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating users:', error);
    process.exit(1);
  }
};

createInitialUsers();

