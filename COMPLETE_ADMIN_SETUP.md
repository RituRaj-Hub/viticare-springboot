# 🎯 Complete Admin Setup Guide

## Part 1: Official Email Setup

### Step 1: Choose Your Email Provider

**Option A: Google Workspace (Recommended)**
- Professional email: `admin@yourdomain.com`
- SMTP: `smtp.gmail.com`
- Port: `587`

**Option B: Microsoft 365 / Outlook**
- Professional email: `admin@yourdomain.com`
- SMTP: `smtp.office365.com`
- Port: `587`

**Option C: Zoho Mail**
- Professional email: `admin@yourdomain.com`
- SMTP: `smtp.zoho.com`
- Port: `587`

**Option D: Custom SMTP Server**
- Use your hosting provider's SMTP
- Check their documentation for settings

---

### Step 2: Get Email Credentials

#### For Google Workspace:
1. Sign in to Google Workspace Admin
2. Go to: Apps → Google Workspace → Gmail
3. Enable SMTP
4. Create App Password:
   - Go to: https://myaccount.google.com/apppasswords
   - Generate 16-character password

#### For Microsoft 365:
1. Sign in to Microsoft 365 Admin
2. Go to: Settings → Mail
3. Use your regular password or App Password
4. Enable SMTP authentication

#### For Zoho:
1. Sign in to Zoho Mail
2. Go to: Settings → Mail Accounts → SMTP
3. Generate App Password if required

---

### Step 3: Update .env File

Edit `server/.env`:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=admin@yourdomain.com
EMAIL_PASS=your-app-password-or-password
MENTOR_EMAIL=mentor@yourdomain.com
ADMIN_EMAIL=admin@yourdomain.com
```

**Example (Google Workspace):**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=admin@viticare.com
EMAIL_PASS=abcdefghijklmnop
MENTOR_EMAIL=mentor@viticare.com
ADMIN_EMAIL=admin@viticare.com
```

**Example (Microsoft 365):**
```env
EMAIL_HOST=smtp.office365.com
EMAIL_PORT=587
EMAIL_USER=admin@viticare.com
EMAIL_PASS=your-password
MENTOR_EMAIL=mentor@viticare.com
ADMIN_EMAIL=admin@viticare.com
```

---

### Step 4: Test Email

```powershell
cd server
npm run test-email
```

---

## Part 2: Create Admin User with Official Email

### Option 1: Interactive Script (Recommended)

```powershell
cd server
npm run create-admin
```

**Follow prompts:**
- Enter admin name
- Enter official email (e.g., `admin@yourdomain.com`)
- Enter phone number
- Enter city
- Enter password

**Example:**
```
Enter admin name: Admin User
Enter admin email: admin@viticare.com
Enter phone number: +91-9876543210
Enter city: Mumbai
Enter password: YourStrongPassword123
```

---

### Option 2: Update Default Script

Edit `server/scripts/createUsers.js`:

**Find:**
```javascript
email: 'admin@viticare.com',
```

**Replace with:**
```javascript
email: 'admin@yourdomain.com',
```

Then run:
```powershell
npm run create-users
```

---

### Option 3: Manual Registration

1. Go to: http://localhost:5173/register
2. Fill form with your official email
3. Register as regular user
4. Update role to admin in database (see below)

---

## Part 3: Login as Admin

### Step 1: Start Application

```powershell
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm run dev
```

### Step 2: Login

1. Go to: **http://localhost:5173/login**
2. Enter credentials:
   - **Email:** `admin@yourdomain.com` (or what you created)
   - **Password:** Your password
3. Click **Login**

### Step 3: Access Admin Dashboard

After login, you'll be redirected to:
- **Admin Dashboard:** http://localhost:5173/admin

Or click **"Dashboard"** in the navbar.

---

## Part 4: View All Client Data

### As Admin, you can access:

#### 1. **Clients Tab** (All Client Details)
- Go to: Admin Dashboard → **"Clients"** tab
- See:
  - Name, Email, Phone, City
  - Number of bookings
  - Total amount spent
  - Join date

#### 2. **Bookings Tab** (All Bookings)
- Go to: Admin Dashboard → **"Bookings"** tab
- See:
  - All bookings from all users
  - Client information (name, email, phone, city)
  - Session details (date, time, type, venue)
  - Payment status and amount

#### 3. **Users Tab** (All Users)
- Go to: Admin Dashboard → **"Users"** tab
- See:
  - All registered users (clients, mentors, admins)
  - Name, Email, Phone, City, Role

#### 4. **Overview Tab** (Statistics)
- Go to: Admin Dashboard → **"Overview"** tab
- See:
  - Total Users
  - Total Clients
  - Total Bookings
  - Total Revenue

---

## Quick Start Checklist

### Email Setup:
- [ ] Choose email provider (Google Workspace/Microsoft 365/Zoho)
- [ ] Get SMTP credentials
- [ ] Update `server/.env` with email settings
- [ ] Test email: `npm run test-email`

### Admin Setup:
- [ ] Create admin user: `npm run create-admin`
- [ ] Use official email (e.g., `admin@yourdomain.com`)
- [ ] Set strong password
- [ ] Login at: http://localhost:5173/login
- [ ] Access Admin Dashboard

### View Data:
- [ ] Login as admin
- [ ] Go to Admin Dashboard
- [ ] Click "Clients" tab → See all client details
- [ ] Click "Bookings" tab → See all bookings
- [ ] Click "Users" tab → See all users

---

## Default Admin Credentials (After create-users)

If you run `npm run create-users` (without customization):

```
Email: admin@viticare.com
Password: admin123
```

**⚠️ Change this password after first login!**

---

## Custom Admin Credentials (After create-admin)

If you run `npm run create-admin`:

```
Email: [Your official email]
Password: [Your chosen password]
```

---

## Troubleshooting

### Can't Login?
- Check if admin user exists
- Verify email and password
- Check backend server is running
- Try: `npm run create-admin` to create new admin

### Don't See Admin Dashboard?
- Verify role is "admin" in database
- Check if logged in
- Try logging out and back in

### Email Not Working?
- Check SMTP settings in `.env`
- Test with: `npm run test-email`
- Verify email provider credentials
- Check firewall/network settings

---

## Summary

1. **Set up official email** → Update `.env` with SMTP settings
2. **Create admin user** → `npm run create-admin` with your official email
3. **Login** → Use your official email and password
4. **View all data** → Admin Dashboard → Clients/Bookings/Users tabs

---

## Need Help?

- **Email Setup:** See `OFFICIAL_EMAIL_SETUP.md`
- **Admin Login:** See `ADMIN_LOGIN_GUIDE.md`
- **Email Test:** Run `npm run test-email`

