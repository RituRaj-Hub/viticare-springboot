# Complete Setup Steps - Make Registration, Login & Booking Work

## 🎯 Goal: Get Registration, Login & Booking Working

### Prerequisites Check
- ✅ Frontend: Running on http://localhost:5173
- ✅ Backend: Ready on http://localhost:5000
- ⚠️ MongoDB: Needs connection string

---

## Step 1: Get MongoDB Connection (5 minutes)

### Quick Option: MongoDB Atlas

1. **Sign Up** (if not done):
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Create free account

2. **Create Cluster**:
   - Click "Build a Database"
   - Choose "FREE (M0) Shared"
   - Select AWS, choose region
   - Click "Create" (wait 1-3 min)

3. **Create User**:
   - Username: `viticare_user`
   - Password: (create strong password - SAVE IT!)
   - Click "Create User"

4. **Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Select "Node.js" version "5.5 or later"
   - **Copy the connection string**

---

## Step 2: Update .env File

### Option A: Use Setup Script
```powershell
.\complete-setup.ps1
```
Paste your connection string when prompted.

### Option B: Manual Update
Edit `server/.env`:
```
MONGODB_URI=mongodb+srv://viticare_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

**Important**: 
- Replace `YOUR_PASSWORD` with your actual password
- Make sure `/viticare` is in the path (database name)
- URL encode special characters in password if needed

---

## Step 3: Start Backend & Test Connection

```bash
cd server
npm run dev
```

**Look for**: "MongoDB Connected: ..."

If you see connection error:
- Check connection string in .env
- Verify network access in Atlas
- Check internet connection

---

## Step 4: Create Initial Users

In a **NEW terminal**:
```bash
cd server
npm run create-users
```

**Output should show**:
- ✅ Admin user created: admin@viticare.com / admin123
- ✅ Mentor user created: mentor@viticare.com / mentor123

---

## Step 5: Create Test Slots (For Booking)

In the same terminal:
```bash
npm run create-slots
```

**This creates**:
- 21 slots (3 per day for next 7 days)
- Times: 10:00 AM, 2:00 PM, 6:00 PM
- Mix of online and offline sessions

---

## Step 6: Test Registration

1. Go to: http://localhost:5173/register
2. Fill the form:
   - Name: Test User
   - Email: test@example.com
   - Phone: +91 98765 43210
   - City: Mumbai
   - Password: test123
   - Confirm Password: test123
3. Click "Create Account"
4. **Should redirect to dashboard** ✅

---

## Step 7: Test Login

1. Go to: http://localhost:5173/login
2. Use credentials:
   - Email: `admin@viticare.com`
   - Password: `admin123`
3. Click "Login"
4. **Should redirect to dashboard** ✅

**Or use your registered account**:
- Email: test@example.com
- Password: test123

---

## Step 8: Test Booking

1. **Login first** (use any account)
2. Go to: http://localhost:5173/book
3. **Select Date**: Choose any future date
4. **Select Time Slot**: Choose from available slots
5. **Choose Session Type**: Online or Offline
6. **Click "Proceed to Payment"**
7. **Razorpay will open** (use test mode)

**Note**: For full payment testing, you need Razorpay keys in .env

---

## ✅ Success Checklist

- [ ] MongoDB connected (see "MongoDB Connected" in server logs)
- [ ] Initial users created (admin & mentor)
- [ ] Test slots created (21 slots)
- [ ] Registration works (can create new account)
- [ ] Login works (can login with credentials)
- [ ] Booking page loads (can see available slots)
- [ ] Payment flow starts (Razorpay opens)

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Check connection string format
- Verify password is correct
- Check network access in Atlas
- Try connection string in MongoDB Compass

### Registration Fails
- Check backend is running on port 5000
- Check MongoDB is connected
- Check browser console for errors
- Verify API endpoint: http://localhost:5000/api/auth/register

### Login Fails
- Verify user exists in database
- Check password is correct
- Check backend logs for errors
- Try creating user again

### Booking Page Empty
- Run: `npm run create-slots`
- Check slots exist in database
- Verify mentor user exists
- Check date is in the future

### Payment Not Working
- Razorpay keys needed in .env (optional for testing)
- Can test booking creation without payment
- Payment verification happens after Razorpay

---

## 🎉 You're Ready!

Once all steps are complete:
- ✅ Registration works
- ✅ Login works  
- ✅ Booking works
- ✅ All pages functional

**Test Users**:
- Admin: admin@viticare.com / admin123
- Mentor: mentor@viticare.com / mentor123
- Client: Register new account

