# Email Setup Guide for VitiCare

## Problem: Clients Not Receiving Emails

If clients are not receiving emails after booking, it's because email credentials are not configured in your `.env` file.

---

## Quick Fix: Set Up Email

### Step 1: Choose Your Email Provider

**Option A: Gmail (Recommended for Testing)**
- Use your Gmail account
- Requires App Password (not regular password)

**Option B: Other Email Providers**
- Outlook, Yahoo, etc.
- Check their SMTP settings

---

## Step 2: Gmail Setup (Recommended)

### A. Enable 2-Factor Authentication
1. Go to: https://myaccount.google.com/security
2. Enable "2-Step Verification"

### B. Create App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (Custom name)"
3. Enter: "VitiCare"
4. Click "Generate"
5. **Copy the 16-character password** (you'll need this!)

### C. Update .env File

Edit `server/.env` and add:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
MENTOR_EMAIL=mentor-email@gmail.com
ADMIN_EMAIL=admin-email@gmail.com
```

**Example:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=viticare.healing@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
MENTOR_EMAIL=mentor@viticare.com
ADMIN_EMAIL=admin@viticare.com
```

**Important:**
- Use the **16-character App Password** (not your regular Gmail password)
- Remove spaces from the app password when pasting
- Keep quotes if there are spaces

---

## Step 3: Restart Backend Server

After updating `.env`:

```powershell
# Stop the server (Ctrl+C)
# Then restart:
cd server
npm run dev
```

---

## Step 4: Test Email

1. Make a test booking
2. Check the backend console for:
   - ✅ `Client email sent successfully to: user@email.com`
   - ❌ `⚠️ Email not configured` (if credentials missing)

---

## Alternative: Use Console Logging (No Email Setup)

If you don't want to set up email right now, the system will:
- ✅ Still complete bookings
- ✅ Log email details to console
- ✅ Show what would be sent

Check backend console for email details when booking completes.

---

## Troubleshooting

### Error: "Invalid login"
- **Problem**: Wrong password or app password not used
- **Fix**: Use App Password, not regular password

### Error: "Connection timeout"
- **Problem**: Firewall or network issue
- **Fix**: Check internet connection, try different network

### Error: "Authentication failed"
- **Problem**: 2FA not enabled or wrong app password
- **Fix**: Enable 2FA and generate new app password

### Emails go to spam
- **Problem**: Gmail marks as spam initially
- **Fix**: Check spam folder, mark as "Not Spam"

---

## Email Configuration Checklist

- [ ] Gmail 2-Factor Authentication enabled
- [ ] App Password generated (16 characters)
- [ ] `.env` file updated with:
  - [ ] `EMAIL_HOST=smtp.gmail.com`
  - [ ] `EMAIL_PORT=587`
  - [ ] `EMAIL_USER=your-email@gmail.com`
  - [ ] `EMAIL_PASS=your-app-password`
  - [ ] `MENTOR_EMAIL=mentor-email@gmail.com`
  - [ ] `ADMIN_EMAIL=admin-email@gmail.com`
- [ ] Backend server restarted
- [ ] Test booking completed
- [ ] Email received (check spam folder too!)

---

## What Emails Are Sent?

1. **Client Email**: Booking confirmation with all details
2. **Mentor Email**: New booking notification with participant details
3. **Admin Email**: Booking and payment notification

All emails include:
- Session date, time, type
- Venue (for offline) or meeting link (for online)
- Payment status and amount
- Participant information (for mentor/admin)

---

## Need Help?

Check backend console logs when booking:
- ✅ Success: `Client email sent successfully to: ...`
- ⚠️ Warning: `Email not configured` (add credentials to .env)
- ❌ Error: Check error message for details

