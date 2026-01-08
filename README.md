# VitiCare - Healing Support Platform for Vitiligo Patients

A complete, modern, visually stunning platform that supports Vitiligo patients with emotional healing, confidence building, and community connection.

## 🚀 Features

- **User Authentication**: Secure registration and login system
- **Session Booking**: Book healing sessions with date/time selection
- **Payment Integration**: Secure payment processing via Razorpay (₹99 per session)
- **Email Notifications**: Automated emails to users, mentors, and admins
- **Role-Based Dashboards**: 
  - Client Dashboard: View bookings and session details
  - Mentor Dashboard: Manage sessions and view participants
  - Admin Dashboard: System analytics, user management, booking management
- **Modern UI/UX**: Beautiful, responsive design with animations

## 🛠 Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Razorpay Payment Gateway
- Nodemailer (Email service)

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context (Auth)
│   │   ├── utils/         # Utility functions
│   │   └── App.jsx        # Main app component
│   └── package.json
│
└── server/                # Node.js backend
    ├── config/           # Database configuration
    ├── controllers/      # Route controllers
    ├── models/           # MongoDB models
    ├── routes/           # API routes
    ├── middlewares/      # Auth middleware
    ├── emails/           # Email service
    └── server.js         # Entry point
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Razorpay account (for payments)
- Email service credentials (Gmail or other SMTP)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd viticare
```

2. **Install Backend Dependencies**
```bash
cd server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../client
npm install
```

4. **Configure Environment Variables**

Create `server/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/viticare
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

FRONTEND_URL=http://localhost:5173
```

5. **Start MongoDB**
```bash
# Make sure MongoDB is running
mongod
```

6. **Start Backend Server**
```bash
cd server
npm run dev
```

7. **Start Frontend Development Server**
```bash
cd client
npm run dev
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Bookings
- `POST /api/bookings` - Create booking
- `POST /api/bookings/confirm-payment` - Confirm payment
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/mentor-bookings` - Get mentor bookings
- `GET /api/bookings/all` - Get all bookings (admin)

### Slots
- `GET /api/slots/available` - Get available slots
- `GET /api/slots/:id` - Get slot by ID
- `POST /api/slots` - Create slot (mentor/admin)
- `PUT /api/slots/:id` - Update slot (mentor/admin)
- `DELETE /api/slots/:id` - Delete slot (admin)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

### Users
- `GET /api/users` - Get all users (admin)
- `GET /api/users/stats` - Get system stats (admin)

## 🎨 Design System

### Colors
- Primary: `#6C63FF` (Soft Indigo)
- Secondary: `#45C4B0` (Teal)
- Accent: `#FFB4A2` (Warm Peach)
- Text: `#1B1B1B`
- Grey: `#A2A2A2`
- Background: `#F9FAFB`

### Typography
- Headings: Montserrat / Poppins (Semi-Bold)
- Body: Inter / Lato (Regular)

## 🔐 User Roles

1. **Client**: Default role, can book sessions
2. **Mentor**: Can create slots, view participants
3. **Admin**: Full system access, analytics, user management

## 📧 Email Notifications

The system sends automated emails:
- **Client Email**: Booking confirmation with session details
- **Mentor Email**: New booking notification with participant details
- **Admin Email**: Booking and payment information

## 💳 Payment Integration

Uses Razorpay for secure payment processing:
- Amount: ₹99 per session
- Currency: INR
- Payment verification with signature validation

## 🚀 Deployment

### Backend
1. Set up MongoDB Atlas or use cloud MongoDB
2. Configure environment variables on hosting platform
3. Deploy to Heroku, Railway, or similar

### Frontend
1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update API URL in environment variables

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@viticare.com or visit our website.

---

Built with ❤️ for the Vitiligo community

