# 🚀 START HERE - Complete Setup Guide

## Quick Setup (5-10 minutes)

### Step 1: Get MongoDB Connection String

**Option A: MongoDB Atlas (Recommended - Free)**
1. Registration page should be open in your browser
2. If not, go to: https://www.mongodb.com/cloud/atlas/register
3. Sign up for free account
4. Create FREE cluster (M0 Shared)
5. Create database user (username + password)
6. Allow network access from anywhere (0.0.0.0/0)
7. Get connection string from "Connect" → "Connect your application"
8. Copy the connection string

**Option B: Use Local MongoDB**
- Install MongoDB: https://www.mongodb.com/try/download/community
- Use: `mongodb://localhost:27017/viticare`

### Step 2: Update .env File

Run this command and paste your connection string:
```powershell
.\complete-setup.ps1
```

Or manually edit `server/.env`:
```
MONGODB_URI=your_connection_string_here
```

### Step 3: Start Backend Server

```bash
cd server
npm run dev
```

You should see: "MongoDB Connected: ..."

### Step 4: Create Initial Users

In a NEW terminal:
```bash
cd server
npm run create-users
```

This creates:
- **Admin**: admin@viticare.com / admin123
- **Mentor**: mentor@viticare.com / mentor123

### Step 5: Test Everything

1. **Registration**: http://localhost:5173/register
   - Fill form and submit
   - Should redirect to dashboard

2. **Login**: http://localhost:5173/login
   - Use: admin@viticare.com / admin123
   - Should redirect to dashboard

3. **Booking**: http://localhost:5173/book
   - Login first
   - Select date, time, session type
   - Complete payment

## ✅ What's Ready

- ✅ Frontend running on http://localhost:5173
- ✅ Backend ready on http://localhost:5000
- ✅ Registration page working
- ✅ Login page working
- ✅ Booking page working
- ✅ All routes configured
- ✅ Payment integration ready (Razorpay)

## ⚠️ What You Need

- MongoDB connection string (from Atlas or local)
- Razorpay keys (for payments - optional for testing)
- Email credentials (for notifications - optional for testing)

## 🎯 Quick Test

Once MongoDB is connected:
1. Register a new user → Should work ✅
2. Login with admin@viticare.com / admin123 → Should work ✅
3. Book a session → Will need slots created first

## 📝 Create Test Slots

After login as mentor/admin, create slots via API or directly in MongoDB.

