// Test email configuration
// Run: node scripts/test-email.js

import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config({ path: './.env' });

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function testEmail() {
  console.log('📧 Testing Email Configuration...\n');

  // Check configuration
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('❌ Email not configured!');
    console.log('\nPlease add to server/.env:');
    console.log('EMAIL_HOST=smtp.gmail.com');
    console.log('EMAIL_PORT=587');
    console.log('EMAIL_USER=your-email@gmail.com');
    console.log('EMAIL_PASS=your-app-password');
    process.exit(1);
  }

  console.log('✅ Email credentials found');
  console.log(`   Host: ${process.env.EMAIL_HOST || 'smtp.gmail.com'}`);
  console.log(`   Port: ${process.env.EMAIL_PORT || 587}`);
  console.log(`   User: ${process.env.EMAIL_USER}`);

  // Test connection
  try {
    await transporter.verify();
    console.log('\n✅ SMTP connection successful!');
    console.log('   Email is properly configured.\n');

    // Send test email
    const testEmail = process.env.EMAIL_USER; // Send to yourself
    console.log(`📤 Sending test email to: ${testEmail}...`);

    const info = await transporter.sendMail({
      from: `"VitiCare Test" <${process.env.EMAIL_USER}>`,
      to: testEmail,
      subject: 'VitiCare Email Test - Configuration Working!',
      html: `
        <h2>✅ Email Configuration Test</h2>
        <p>If you received this email, your VitiCare email configuration is working correctly!</p>
        <p>Clients will now receive booking confirmation emails.</p>
      `,
    });

    console.log('✅ Test email sent successfully!');
    console.log(`   Message ID: ${info.messageId}`);
    console.log('\n📬 Check your inbox (and spam folder) for the test email.');
  } catch (error) {
    console.error('\n❌ Email test failed!');
    console.error('Error:', error.message);
    console.log('\nCommon issues:');
    console.log('1. Wrong password - Use Gmail App Password, not regular password');
    console.log('2. 2FA not enabled - Enable 2-Factor Authentication in Google Account');
    console.log('3. App Password not generated - Create one at: https://myaccount.google.com/apppasswords');
    process.exit(1);
  }
}

testEmail();

