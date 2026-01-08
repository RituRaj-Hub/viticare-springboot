# 📧 Use Personal Gmail for Testing - Free Setup

## Use Your Own Gmail Account (No Payment Required!)

Perfect for learning and testing. You can upgrade to Google Workspace later when ready.

---

## Step 1: Enable 2-Factor Authentication

1. **Go to:** https://myaccount.google.com/security
2. **Find:** "2-Step Verification"
3. **Click:** "Get Started" or "Turn On"
4. **Follow steps** to enable 2FA
   - You'll need your phone number
   - Google will send verification code

---

## Step 2: Generate App Password

1. **Go to:** https://myaccount.google.com/apppasswords
   - Or: Google Account → Security → 2-Step Verification → App Passwords

2. **Select:**
   - **App:** Mail
   - **Device:** Other (Custom name)
   - **Name:** VitiCare

3. **Click:** "Generate"

4. **Copy the 16-character password:**
   - Example: `abcd efgh ijkl mnop`
   - **Remove spaces:** `abcdefghijklmnop`
   - **SAVE THIS!** (You can only see it once)

---

## Step 3: Update .env File

1. **Open:** `D:\PersonalProjects\server\.env`

2. **Update email settings:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=abcdefghijklmnop
   MENTOR_EMAIL=your-email@gmail.com
   ADMIN_EMAIL=your-email@gmail.com
   ```

   **Replace:**
   - `your-email@gmail.com` with YOUR Gmail address
   - `abcdefghijklmnop` with YOUR App Password (no spaces)

3. **Example:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=john.doe@gmail.com
   EMAIL_PASS=abcd efgh ijkl mnop
   ```

   **After removing spaces:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=john.doe@gmail.com
   EMAIL_PASS=abcdefghijklmnop
   ```

4. **Save the file**

---

## Step 4: Test Email Configuration

```powershell
cd D:\PersonalProjects\server
npm run test-email
```

**Expected result:**
```
✅ SMTP connection successful!
✅ Test email sent successfully!
📬 Check your inbox (and spam folder)
```

---

## Step 5: Create Admin User

```powershell
cd D:\PersonalProjects\server
npm run create-admin
```

**Enter:**
- **Name:** Admin User
- **Email:** your-email@gmail.com (or any email you want for admin login)
- **Phone:** Your phone
- **City:** Your city
- **Password:** Choose password

**Note:** Admin login email can be different from the email used for sending. But for simplicity, you can use the same email.

---

## How It Works

### When Client Books:

1. **Client receives email:**
   - Sent FROM: your-email@gmail.com
   - Sent TO: client's email
   - Subject: "Your Healing Session is Confirmed - VitiCare"
   - Contains: All booking details

2. **You receive email (as mentor/admin):**
   - Sent FROM: your-email@gmail.com
   - Sent TO: your-email@gmail.com (MENTOR_EMAIL)
   - Subject: "New Booking - [Date] at [Time]"
   - Contains: Client details + session info

3. **You receive email (as admin):**
   - Sent FROM: your-email@gmail.com
   - Sent TO: your-email@gmail.com (ADMIN_EMAIL)
   - Subject: "New Booking & Payment - [Client Name]"
   - Contains: All booking and payment details

---

## Example .env Configuration

```env
# Server Settings
PORT=5000
MONGODB_URI=mongodb+srv://...

# Email Settings (Your Personal Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=yourname@gmail.com
EMAIL_PASS=your-16-char-app-password

# Notification Emails (All go to you for now)
MENTOR_EMAIL=yourname@gmail.com
ADMIN_EMAIL=yourname@gmail.com

# Other Settings
JWT_SECRET=...
FRONTEND_URL=http://localhost:5173
```

---

## Quick Setup Script

You can also use the helper script:

```powershell
cd D:\PersonalProjects\server
.\update-email.ps1
```

**Enter:**
- Your Gmail address
- Your App Password

---

## Testing the Setup

### 1. Test Email Sending:
```powershell
cd server
npm run test-email
```

### 2. Make a Test Booking:
1. Register a test client
2. Book a session
3. Complete payment (demo mode)
4. Check your email inbox
5. Check client's email inbox

### 3. Verify Emails Received:
- ✅ Client confirmation email
- ✅ Mentor notification email
- ✅ Admin notification email

---

## Important Notes

### Email Limits:
- **Gmail Free:** 500 emails/day
- **For testing:** More than enough!
- **For production:** Consider Google Workspace later

### Email Appearance:
- **From Name:** "VitiCare" (set in code)
- **From Email:** your-email@gmail.com
- **Reply-To:** your-email@gmail.com

### Multiple Recipients:
- All mentor/admin emails go to your Gmail
- Client emails go to their registered email
- You'll receive notifications for every booking

---

## Upgrade Later (When Ready)

When you're ready for production:

1. **Sign up for Google Workspace**
2. **Get domain email:** admin@yourdomain.com
3. **Update .env** with new email
4. **No code changes needed!**

The system will work the same way, just with a professional email address.

---

## Troubleshooting

### "Invalid login" Error?
- ✅ Use App Password (not regular password)
- ✅ Remove spaces from App Password
- ✅ Enable 2-Step Verification first

### Emails Not Sending?
- ✅ Check spam folder
- ✅ Verify App Password is correct
- ✅ Test with: `npm run test-email`

### Too Many Emails?
- You'll receive 2 emails per booking (mentor + admin)
- This is normal for testing
- In production, you can separate these

---

## Quick Checklist

- [ ] Enable 2-Step Verification on Gmail
- [ ] Generate App Password (16 characters)
- [ ] Update `server/.env` with your Gmail
- [ ] Remove spaces from App Password
- [ ] Test email: `npm run test-email`
- [ ] Create admin: `npm run create-admin`
- [ ] Make test booking
- [ ] Verify emails received (you + client)

---

## Summary

1. **Use your personal Gmail** - Free, no payment
2. **Get App Password** - Required for SMTP
3. **Update .env** - Add your Gmail credentials
4. **Test** - Verify emails work
5. **Start booking** - You'll receive all notifications
6. **Upgrade later** - When ready for production

**Perfect for learning!** 🎓

