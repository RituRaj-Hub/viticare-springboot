# 🔍 Debug Email Issues - No Emails Received

## Problem: No Emails Received

If you registered and booked but didn't receive emails, let's debug step by step.

---

## Step 1: Check Backend Console

**Look at your backend server console** (where `npm run dev` is running).

### What to Look For:

**✅ Success Messages:**
```
✅ Registration email sent successfully to: client@email.com
✅ New user notification email sent successfully
✅ Client email sent successfully to: client@email.com
✅ Mentor email sent successfully
✅ Admin email sent successfully
```

**⚠️ Warning Messages:**
```
⚠️  Email not configured. EMAIL_USER and EMAIL_PASS required in .env
📧 Would send email to: client@email.com
```

**❌ Error Messages:**
```
❌ Error sending registration email: Invalid login
❌ Error sending client email: Authentication failed
```

---

## Step 2: Check Email Configuration

### Verify .env File:

1. **Open:** `D:\PersonalProjects\server\.env`

2. **Check these lines:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=ritulearning0801@gmail.com
   EMAIL_PASS=your-app-password-here
   MENTOR_EMAIL=ritulearning0801@gmail.com
   ADMIN_EMAIL=ritulearning0801@gmail.com
   ```

3. **Common Issues:**
   - ❌ `EMAIL_PASS` is empty or has regular password
   - ❌ `EMAIL_PASS` has spaces
   - ❌ `MENTOR_EMAIL` or `ADMIN_EMAIL` is placeholder

---

## Step 3: Test Email Configuration

```powershell
cd D:\PersonalProjects\server
npm run test-email
```

**Expected Result:**
```
✅ SMTP connection successful!
✅ Test email sent successfully!
```

**If Error:**
- Check App Password is correct
- Verify 2FA is enabled
- Make sure no spaces in App Password

---

## Step 4: Check Backend Server Status

1. **Is backend running?**
   - Check terminal where `npm run dev` is running
   - Should see: "Server running on port 5000"

2. **Restart backend:**
   ```powershell
   # Stop server (Ctrl+C)
   cd D:\PersonalProjects\server
   npm run dev
   ```

3. **Watch console** when you register/book
   - Look for email messages
   - Check for errors

---

## Step 5: Common Issues & Fixes

### Issue 1: "Email not configured" Warning

**Problem:** `EMAIL_USER` or `EMAIL_PASS` missing/empty

**Fix:**
1. Open `.env` file
2. Make sure `EMAIL_USER` and `EMAIL_PASS` are set
3. Restart backend server

---

### Issue 2: "Invalid login" Error

**Problem:** Using regular password instead of App Password

**Fix:**
1. Get App Password: https://myaccount.google.com/apppasswords
2. Update `.env`: Replace `EMAIL_PASS` with App Password (no spaces)
3. Restart backend

---

### Issue 3: Emails Go to Spam

**Problem:** Gmail marks emails as spam

**Fix:**
1. Check spam folder
2. Mark as "Not Spam"
3. Emails should come to inbox after

---

### Issue 4: Temp Mail Doesn't Receive

**Problem:** Temp mail services delete emails quickly or block them

**Fix:**
- Use real email for testing (Gmail, Outlook, etc.)
- Temp mail is unreliable for receiving emails

---

## Step 6: Verify Email Sending

### Check Backend Logs:

When you register, you should see:
```
✅ Registration email sent successfully to: client@email.com
✅ New user notification email sent successfully
```

When you book, you should see:
```
✅ Client email sent successfully to: client@email.com
✅ Mentor email sent successfully
✅ Admin email sent successfully
```

**If you see warnings instead:**
- Email is not configured properly
- Check `.env` file

**If you see errors:**
- Check error message
- Usually authentication issue

---

## Quick Debug Checklist

- [ ] Backend server is running
- [ ] `.env` file has `EMAIL_USER` set
- [ ] `.env` file has `EMAIL_PASS` set (App Password, not regular password)
- [ ] `MENTOR_EMAIL` and `ADMIN_EMAIL` are set to your email
- [ ] App Password has no spaces
- [ ] 2FA is enabled on Gmail
- [ ] Test email works: `npm run test-email`
- [ ] Check backend console for email messages
- [ ] Check spam folder
- [ ] Use real email (not temp mail) for testing

---

## Test Steps

1. **Test Email Config:**
   ```powershell
   cd server
   npm run test-email
   ```

2. **Register New User:**
   - Watch backend console
   - Look for email messages

3. **Book Session:**
   - Watch backend console
   - Look for email messages

4. **Check Your Email:**
   - Inbox
   - Spam folder

---

## Still Not Working?

Share:
1. What you see in backend console (copy the messages)
2. Result of `npm run test-email`
3. Your `.env` email settings (hide password)

Then I can help fix the specific issue!

