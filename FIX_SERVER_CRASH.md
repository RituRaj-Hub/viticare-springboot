# 🔧 Fix: Server Crash - "app crashed"

## Error:
```
[nodemon] app crashed - waiting for file changes before starting...
```

## Problem:
The server crashes because `EMAIL_PASS` in `.env` is **empty**, and nodemailer tries to create a transporter with empty credentials.

---

## ✅ Quick Fix (Temporary)

### Step 1: Add Temporary Password

1. **Open:** `D:\PersonalProjects\server\.env`

2. **Find:**
   ```env
   EMAIL_PASS=
   ```

3. **Replace with (temporary):**
   ```env
   EMAIL_PASS=temp_placeholder_update_with_app_password
   ```

4. **Save file**

5. **Server should start now!** (but emails won't send)

---

## ✅ Permanent Fix

### Step 1: Get Gmail App Password

1. **Go to:** https://myaccount.google.com/apppasswords
2. **Enable 2-Step Verification** (if not enabled)
3. **Generate App Password:**
   - App: Mail
   - Device: Other (Custom name: "VitiCare")
   - Click "Generate"
4. **Copy 16-character password** (remove spaces)

### Step 2: Update .env

1. **Open:** `D:\PersonalProjects\server\.env`

2. **Replace temporary password:**
   ```env
   EMAIL_PASS=temp_placeholder_update_with_app_password
   ```
   
   **With real App Password:**
   ```env
   EMAIL_PASS=abcdefghijklmnop
   ```
   (Your 16-character App Password, no spaces)

3. **Save file**

### Step 3: Restart Server

1. **Stop server:** `Ctrl + C`
2. **Start again:**
   ```powershell
   npm run dev
   ```

---

## ✅ Verify Server is Running

After fixing, you should see:
```
Server running on port 5000
MongoDB Connected: ...
```

**NOT:**
```
[nodemon] app crashed
```

---

## 🧪 Test

1. **Server starts:** ✅ No crash
2. **Test email:**
   ```powershell
   npm run test-email
   ```
   Should work with real App Password

3. **Register user:** Should see email messages in console
4. **Book session:** Should see email messages in console

---

## Summary

**Crash Cause:** Empty `EMAIL_PASS`  
**Quick Fix:** Add temporary value (server starts, emails don't send)  
**Permanent Fix:** Add Gmail App Password (everything works)

**After fixing, server will start and emails will work!** 🎉

