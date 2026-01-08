import nodemailer from 'nodemailer';

// Create transporter only if credentials are available
const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }
  
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendClientEmail = async (booking, user) => {
  const mailOptions = {
    from: `"VitiCare" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: 'Your Healing Session is Confirmed - VitiCare',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #1B1B1B; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #F9FAFB; }
          .header { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #F9FAFB; padding: 15px; border-radius: 8px; margin: 15px 0; }
          .cta { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Your Healing Session is Confirmed!</h1>
          </div>
          <div class="content">
            <p>Dear ${user.name},</p>
            <p>We're so glad you've taken this step towards healing. You're not alone, and we're here to support you every step of the way.</p>
            
            <div class="info-box">
              <h3>Session Details:</h3>
              <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p><strong>Time:</strong> ${booking.time}</p>
              <p><strong>Type:</strong> ${booking.sessionType === 'online' ? 'Online Session' : 'Offline Session'}</p>
              ${booking.sessionType === 'offline' && booking.venue ? `<p><strong>Venue:</strong> ${booking.venue}</p>` : ''}
              ${booking.sessionType === 'online' && booking.meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${booking.meetingLink}">${booking.meetingLink}</a></p>` : ''}
              <p><strong>Amount Paid:</strong> ₹${booking.amount}</p>
              <p><strong>Payment Status:</strong> ${booking.paymentStatus === 'completed' ? '✅ Completed' : 'Pending'}</p>
              ${booking.paymentId ? `<p><strong>Payment ID:</strong> ${booking.paymentId}</p>` : ''}
            </div>

            <p>This session will be conducted in a supportive group of 10-15 people who understand your journey. Our award-winning mentor will guide you through emotional healing and confidence building.</p>
            
            <p>Remember, healing is a journey, and you've just taken an important step. We're proud of you!</p>
            
            <p>If you have any questions, feel free to reach out to us.</p>
            
            <p>With love and support,<br>The VitiCare Team</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️  Email not configured. EMAIL_USER and EMAIL_PASS required in .env');
      console.log('📧 Would send email to:', user.email);
      console.log('📧 Subject:', mailOptions.subject);
      return;
    }

    const transporter = getTransporter();
    if (!transporter) {
      console.warn('⚠️  Email transporter not available. Check EMAIL_USER and EMAIL_PASS in .env');
      return;
    }

    await transporter.sendMail(mailOptions);
    console.log('✅ Client email sent successfully to:', user.email);
  } catch (error) {
    console.error('❌ Error sending client email:', error.message);
    console.error('Full error:', error);
    // Don't throw - allow booking to complete even if email fails
  }
};

export const sendMentorEmail = async (booking, user, slot) => {
  const mailOptions = {
    from: `"VitiCare" <${process.env.EMAIL_USER}>`,
    to: process.env.MENTOR_EMAIL || process.env.EMAIL_USER,
    subject: `New Booking - ${new Date(booking.date).toLocaleDateString()} at ${booking.time}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #1B1B1B; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #F9FAFB; }
          .header { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #F9FAFB; padding: 15px; border-radius: 8px; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Session Booking</h1>
          </div>
          <div class="content">
            <h2>Session Details:</h2>
            <div class="info-box">
              <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p><strong>Time:</strong> ${booking.time}</p>
              <p><strong>Type:</strong> ${booking.sessionType === 'online' ? 'Online Session' : 'Offline Session'}</p>
              ${booking.sessionType === 'offline' && booking.venue ? `<p><strong>Venue Location:</strong> ${booking.venue}</p>` : ''}
              ${booking.sessionType === 'online' && booking.meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${booking.meetingLink}">${booking.meetingLink}</a></p>` : ''}
              <p><strong>Current Bookings:</strong> ${slot.bookedCount} / ${slot.limit}</p>
              <p><strong>Payment Status:</strong> ${booking.paymentStatus === 'completed' ? '✅ Completed' : 'Pending'}</p>
              <p><strong>Amount:</strong> ₹${booking.amount}</p>
            </div>

            <h2>Participant Information:</h2>
            <div class="info-box">
              <p><strong>Name:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Phone:</strong> ${user.phone}</p>
              <p><strong>City:</strong> ${user.city}</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️  Email not configured. EMAIL_USER and EMAIL_PASS required in .env');
      console.log('📧 Would send mentor email for booking:', booking._id);
      return;
    }

    const transporter = getTransporter();
    if (!transporter) {
      console.warn('⚠️  Email transporter not available. Check EMAIL_USER and EMAIL_PASS in .env');
      return;
    }

    await transporter.sendMail(mailOptions);
    console.log('✅ Mentor email sent successfully');
  } catch (error) {
    console.error('❌ Error sending mentor email:', error.message);
    // Don't throw - allow booking to complete even if email fails
  }
};

export const sendAdminEmail = async (booking, user, slot) => {
  const mailOptions = {
    from: `"VitiCare" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
    subject: `New Booking & Payment - ${user.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #1B1B1B; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #F9FAFB; }
          .header { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #F9FAFB; padding: 15px; border-radius: 8px; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Booking & Payment Received</h1>
          </div>
          <div class="content">
            <h2>User Information:</h2>
            <div class="info-box">
              <p><strong>Name:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Phone:</strong> ${user.phone}</p>
              <p><strong>City:</strong> ${user.city}</p>
            </div>

            <h2>Session Details:</h2>
            <div class="info-box">
              <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p><strong>Time:</strong> ${booking.time}</p>
              <p><strong>Type:</strong> ${booking.sessionType === 'online' ? 'Online Session' : 'Offline Session'}</p>
              ${booking.sessionType === 'offline' && booking.venue ? `<p><strong>Venue Location:</strong> ${booking.venue}</p>` : ''}
              ${booking.sessionType === 'online' && booking.meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${booking.meetingLink}">${booking.meetingLink}</a></p>` : ''}
              <p><strong>Slot ID:</strong> ${booking.slotId}</p>
            </div>

            <h2>Payment Information:</h2>
            <div class="info-box">
              <p><strong>Amount:</strong> ₹${booking.amount}</p>
              <p><strong>Payment Status:</strong> ${booking.paymentStatus}</p>
              ${booking.razorpayPaymentId ? `<p><strong>Payment ID:</strong> ${booking.razorpayPaymentId}</p>` : ''}
              ${booking.razorpayOrderId ? `<p><strong>Order ID:</strong> ${booking.razorpayOrderId}</p>` : ''}
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️  Email not configured. EMAIL_USER and EMAIL_PASS required in .env');
      console.log('📧 Would send admin email for booking:', booking._id);
      return;
    }

    const transporter = getTransporter();
    if (!transporter) {
      console.warn('⚠️  Email transporter not available. Check EMAIL_USER and EMAIL_PASS in .env');
      return;
    }

    await transporter.sendMail(mailOptions);
    console.log('✅ Admin email sent successfully');
  } catch (error) {
    console.error('❌ Error sending admin email:', error.message);
    // Don't throw - allow booking to complete even if email fails
  }
};

export const sendRegistrationEmail = async (user) => {
  const mailOptions = {
    from: `"VitiCare" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: 'Welcome to VitiCare - Your Healing Journey Begins',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #1B1B1B; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #F9FAFB; }
          .header { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #F9FAFB; padding: 15px; border-radius: 8px; margin: 15px 0; }
          .cta { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to VitiCare! 🌟</h1>
          </div>
          <div class="content">
            <p>Dear ${user.name},</p>
            <p>We're so excited to have you join our supportive community! You've taken the first step towards healing, and we're here to support you every step of the way.</p>
            
            <div class="info-box">
              <h3>Your Account Details:</h3>
              <p><strong>Name:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>City:</strong> ${user.city}</p>
            </div>

            <p>You can now:</p>
            <ul>
              <li>✅ Book healing sessions with our award-winning mentor</li>
              <li>✅ Join supportive group sessions (10-15 people)</li>
              <li>✅ Access your dashboard to manage bookings</li>
              <li>✅ Connect with others on their healing journey</li>
            </ul>
            
            <p>Ready to book your first session? It's just ₹99 and includes emotional healing, confidence building, and community support.</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/book" class="cta">Book Your First Session</a>
            </div>
            
            <p>Remember, you're not alone. We're here to help you heal, grow, and thrive.</p>
            
            <p>With love and support,<br>The VitiCare Team</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️  Email not configured. Would send registration email to:', user.email);
      return;
    }

    const transporter = getTransporter();
    if (!transporter) {
      console.warn('⚠️  Email transporter not available. Check EMAIL_USER and EMAIL_PASS in .env');
      return;
    }

    await transporter.sendMail(mailOptions);
    console.log('✅ Registration email sent successfully to:', user.email);
  } catch (error) {
    console.error('❌ Error sending registration email:', error.message);
  }
};

export const sendNewUserNotification = async (user) => {
  const mailOptions = {
    from: `"VitiCare" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
    subject: `New User Registration - ${user.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #1B1B1B; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #F9FAFB; }
          .header { background: linear-gradient(135deg, #6C63FF 0%, #45C4B0 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #F9FAFB; padding: 15px; border-radius: 8px; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New User Registration</h1>
          </div>
          <div class="content">
            <p>A new user has registered on VitiCare!</p>
            
            <div class="info-box">
              <h3>User Information:</h3>
              <p><strong>Name:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Phone:</strong> ${user.phone}</p>
              <p><strong>City:</strong> ${user.city}</p>
              <p><strong>Role:</strong> ${user.role}</p>
              <p><strong>Registered:</strong> ${new Date(user.createdAt).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            <p>You can view all users in the Admin Dashboard.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️  Email not configured. Would send new user notification');
      return;
    }

    const transporter = getTransporter();
    if (!transporter) {
      console.warn('⚠️  Email transporter not available. Check EMAIL_USER and EMAIL_PASS in .env');
      return;
    }

    await transporter.sendMail(mailOptions);
    console.log('✅ New user notification email sent successfully');
  } catch (error) {
    console.error('❌ Error sending new user notification:', error.message);
  }
};

