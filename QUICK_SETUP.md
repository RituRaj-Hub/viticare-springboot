# Quick Setup Guide - Make Registration, Login & Booking Work

## Step 1: MongoDB Atlas Setup (5 minutes)

### A. Create Account & Cluster
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (free account)
3. Click "Build a Database"
4. Choose "FREE (M0) Shared"
5. Select AWS, choose region (Mumbai/Singapore)
6. Click "Create" (wait 1-3 minutes)

### B. Create Database User
1. Username: `viticare_user`
2. Password: Create strong password (SAVE IT!)
3. Click "Create User"

### C. Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### D. Get Connection String
1. Go to "Database" → Click "Connect"
2. Choose "Connect your application"
3. Select "Node.js" version "5.5 or later"
4. Copy the connection string

### E. Update .env File
Open `server/.env` and update:
```
MONGODB_URI=mongodb+srv://viticare_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

Replace:
- `viticare_user` with your username
- `YOUR_PASSWORD` with your password
- `cluster0.xxxxx` with your cluster name
- Make sure `/viticare` is in the path (database name)

## Step 2: Start Backend Server

```bash
cd server
npm run dev
```

You should see: "MongoDB Connected: ..."

## Step 3: Create Initial Users

In a new terminal:
```bash
cd server
npm run create-users
```

This creates:
- Admin: admin@viticare.com / admin123
- Mentor: mentor@viticare.com / mentor123

## Step 4: Test Registration, Login & Booking

### Test Registration:
1. Go to: http://localhost:5173/register
2. Fill in the form
3. Submit
4. Should redirect to dashboard

### Test Login:
1. Go to: http://localhost:5173/login
2. Use: admin@viticare.com / admin123
3. Should redirect to dashboard

### Test Booking:
1. Login first
2. Go to: http://localhost:5173/book
3. Select date, time, session type
4. Complete payment (Razorpay test mode)

## Troubleshooting

- **MongoDB Connection Failed**: Check connection string in .env
- **Registration Fails**: Check backend is running on port 5000
- **Login Fails**: Check user exists in database
- **Booking Fails**: Check slots exist (create via admin panel)

## Quick Test Users

After running `npm run create-users`:
- **Admin**: admin@viticare.com / admin123
- **Mentor**: mentor@viticare.com / mentor123
- **Client**: Register new account

