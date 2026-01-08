// Create Admin with Custom Email
// Run: node scripts/createCustomAdmin.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import readline from 'readline';
import User from '../models/User.js';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const createCustomAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/viticare');

    console.log('\n=== Create Custom Admin User ===\n');

    // Get admin details
    const name = await question('Enter admin name (e.g., Admin User): ');
    const email = await question('Enter admin email (e.g., admin@yourdomain.com): ');
    const phone = await question('Enter phone number: ');
    const city = await question('Enter city: ');
    const password = await question('Enter password (min 6 characters): ');

    if (password.length < 6) {
      console.log('❌ Password must be at least 6 characters');
      process.exit(1);
    }

    // Check if admin exists
    const adminExists = await User.findOne({ email: email.toLowerCase() });
    if (adminExists) {
      console.log(`\n⚠️  User with email ${email} already exists!`);
      const overwrite = await question('Do you want to update it to admin? (yes/no): ');
      if (overwrite.toLowerCase() !== 'yes') {
        console.log('Cancelled.');
        process.exit(0);
      }
      // Update existing user to admin
      adminExists.role = 'admin';
      adminExists.name = name;
      adminExists.phone = phone;
      adminExists.city = city;
      adminExists.password = await bcrypt.hash(password, 10);
      await adminExists.save();
      console.log(`\n✅ Admin user updated: ${email} / ${password}`);
    } else {
      // Create new admin
      const hashedPassword = await bcrypt.hash(password, 10);
      await User.create({
        name,
        email: email.toLowerCase(),
        phone,
        city,
        password: hashedPassword,
        role: 'admin',
      });
      console.log(`\n✅ Admin user created: ${email} / ${password}`);
    }

    console.log('\n✨ Admin setup complete!');
    console.log(`\nLogin credentials:`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log(`\nYou can now login at: http://localhost:5173/login`);
    console.log(`Admin Dashboard: http://localhost:5173/admin`);

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    rl.close();
    process.exit(1);
  }
};

createCustomAdmin();

