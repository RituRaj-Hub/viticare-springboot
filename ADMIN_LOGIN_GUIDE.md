# 👤 Admin Login & Access Guide

## How to Login as Admin

### Step 1: Create Admin User

**Option A: Using Script (Easiest)**

```powershell
cd D:\PersonalProjects\server
npm run create-users
```

This creates:
- **Admin:** `admin@viticare.com` / `admin123`
- **Mentor:** `mentor@viticare.com` / `mentor123`

**Option B: Manual Registration**

1. Go to: http://localhost:5173/register
2. Fill the form:
   - Name: Admin
   - Email: admin@viticare.com (or your official email)
   - Phone: Your phone
   - City: Your city
   - Password: Choose a strong password
   - **Role:** Select "admin" (if available in UI) or set in backend

**Option C: Direct Database (MongoDB)**

If you have MongoDB access, you can create admin directly.

---

## Step 2: Login as Admin

1. **Go to:** http://localhost:5173/login
2. **Enter credentials:**
   - Email: `admin@viticare.com`
   - Password: `admin123` (or your chosen password)
3. **Click Login**

---

## Step 3: Access Admin Dashboard

After login, you'll be redirected to:
- **Admin Dashboard:** http://localhost:5173/admin

Or navigate manually:
- Click "Dashboard" in navbar
- You'll see "Admin Dashboard" if you're logged in as admin

---

## What You Can See as Admin

### 1. Overview Tab
- Total Users count
- Total Clients count
- Total Bookings count
- Total Revenue

### 2. Users Tab
- All users (clients, mentors, admins)
- Name, Email, Phone, City, Role

### 3. Clients Tab (NEW!)
- **All client details:**
  - Name, Email, Phone, City
  - Number of bookings
  - Total amount spent
  - Join date

### 4. Bookings Tab
- All bookings from all users
- Client information (name, email, phone, city)
- Session details (date, time, type, venue)
- Payment status and amount

---

## Default Admin Credentials

After running `npm run create-users`:

```
Email: admin@viticare.com
Password: admin123
```

**⚠️ Important:** Change this password after first login!

---

## Creating Custom Admin Email

### Method 1: Update createUsers.js Script

Edit `server/scripts/createUsers.js`:

```javascript
// Change this line:
email: 'admin@viticare.com',

// To your official email:
email: 'admin@yourdomain.com',
```

Then run:
```powershell
npm run create-users
```

### Method 2: Register Manually

1. Go to registration page
2. Use your official email
3. Set role to "admin" (may need backend modification)

### Method 3: Update Existing User

If you already registered, you can update your role in MongoDB:

```javascript
// In MongoDB
db.users.updateOne(
  { email: "your-email@yourdomain.com" },
  { $set: { role: "admin" } }
)
```

---

## Accessing All Client Data

### As Admin, you can:

1. **View All Clients:**
   - Admin Dashboard → "Clients" tab
   - See all client information

2. **View All Bookings:**
   - Admin Dashboard → "Bookings" tab
   - See all bookings with client details

3. **View All Users:**
   - Admin Dashboard → "Users" tab
   - See all registered users

4. **View Statistics:**
   - Admin Dashboard → "Overview" tab
   - See system-wide statistics

---

## Security Notes

1. **Change Default Password:**
   - After first login, change `admin123` to a strong password

2. **Use Official Email:**
   - Use your official domain email for admin account
   - More professional and secure

3. **Limit Admin Access:**
   - Only give admin role to trusted users
   - Regular users should have "client" role

---

## Quick Start Checklist

- [ ] Run `npm run create-users` to create admin
- [ ] Login with admin credentials
- [ ] Access Admin Dashboard
- [ ] View "Clients" tab for all client data
- [ ] View "Bookings" tab for all bookings
- [ ] Change default password
- [ ] Update email to official domain (optional)

---

## Troubleshooting

### Can't Login?
- Check if admin user exists: Run `npm run create-users`
- Check email/password are correct
- Check backend server is running

### Don't See Admin Dashboard?
- Verify your role is "admin" in database
- Check if you're logged in
- Try logging out and back in

### Want Different Admin Email?
- Update `createUsers.js` script
- Or create admin manually via registration
- Or update existing user role in database

