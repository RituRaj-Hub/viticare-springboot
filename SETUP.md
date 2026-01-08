# VitiCare Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/viticare
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

FRONTEND_URL=http://localhost:5173
```

**Important Notes:**
- For Gmail, you need to generate an App Password (not your regular password)
- Get Razorpay keys from https://razorpay.com/dashboard
- MongoDB can be local or MongoDB Atlas (cloud)

Start the backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Start the frontend:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 3. Create Admin User

You can create an admin user by registering with role 'admin' or by directly inserting into MongoDB:

```javascript
// In MongoDB shell or using MongoDB Compass
db.users.insertOne({
  name: "Admin",
  email: "admin@viticare.com",
  phone: "1234567890",
  city: "Mumbai",
  password: "$2a$10$hashedpassword", // Use bcrypt to hash
  role: "admin"
})
```

Or use the registration API with role 'admin' (you may need to modify the register endpoint to allow admin registration in development).

### 4. Create Mentor User

Similar to admin, create a mentor user:

```javascript
db.users.insertOne({
  name: "Mentor",
  email: "mentor@viticare.com",
  phone: "1234567890",
  city: "Mumbai",
  password: "$2a$10$hashedpassword",
  role: "mentor"
})
```

### 5. Create Sample Slots

Once you have a mentor user, create slots through the API or directly in MongoDB:

```javascript
// Get mentor ID first
const mentor = db.users.findOne({ role: "mentor" });

// Create a slot
db.slots.insertOne({
  date: new Date("2024-12-25"),
  time: "10:00 AM",
  limit: 15,
  bookedCount: 0,
  mentorId: mentor._id,
  sessionType: "online",
  meetingLink: "https://meet.google.com/xxx-yyyy-zzz",
  isActive: true
})
```

## Testing the Application

1. **Register a new user** at `/register`
2. **Login** at `/login`
3. **Book a session** at `/book`
4. **Complete payment** (use Razorpay test mode)
5. **Check dashboard** at `/dashboard`

## Razorpay Test Mode

For testing payments, use Razorpay test keys:
- Test Key ID: Available in Razorpay Dashboard > Settings > API Keys
- Test Key Secret: Available in Razorpay Dashboard > Settings > API Keys

Use test card numbers:
- Card Number: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date

## Email Configuration

### Gmail Setup:
1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password
4. Use the App Password in `EMAIL_PASS`

### Other SMTP Services:
Update `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, and `EMAIL_PASS` accordingly.

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` or check MongoDB Atlas connection string

### Razorpay Payment Not Working
- Check if Razorpay script is loaded in `index.html`
- Verify Razorpay keys in `.env`
- Check browser console for errors

### Email Not Sending
- Verify SMTP credentials
- Check if App Password is correct (for Gmail)
- Check server logs for email errors

### CORS Issues
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check `cors` configuration in `server.js`

## Production Deployment

### Backend:
1. Set environment variables on hosting platform
2. Use MongoDB Atlas for database
3. Deploy to Heroku, Railway, or similar

### Frontend:
1. Build: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update API URL in environment variables

## Support

For issues or questions, check the README.md or contact support.

