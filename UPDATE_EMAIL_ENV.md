# 🔧 Update Email in .env File - Quick Guide

## Current Problem:
Your `server/.env` file has placeholder values that need to be replaced with real Gmail credentials.

---

## ✅ Step 1: Get Gmail App Password

### A. Enable 2-Factor Authentication
1. Go to: **https://myaccount.google.com/security**
2. Click **"2-Step Verification"**
3. Follow steps to enable it

### B. Generate App Password
1. Go to: **https://myaccount.google.com/apppasswords**
2. Select:
   - **App**: Mail
   - **Device**: Other (Custom name)
   - **Name**: VitiCare
3. Click **"Generate"**
4. **Copy the 16-character password** (looks like: `abcd efgh ijkl mnop`)
   - ⚠️ You can only see it once!

---

## ✅ Step 2: Update .env File

**File Location:** `D:\PersonalProjects\server\.env`

### Option A: Edit with Notepad
```powershell
cd D:\PersonalProjects\server
notepad .env
```

### Option B: Edit with VS Code
```powershell
cd D:\PersonalProjects\server
code .env
```

### What to Change:

**Find these lines:**
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

**Replace with:**
```env
EMAIL_USER=your_actual_email@gmail.com
EMAIL_PASS=abcdefghijklmnop
```

**Example:**
If your email is `viticare.healing@gmail.com` and App Password is `abcd efgh ijkl mnop`:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=viticare.healing@gmail.com
EMAIL_PASS=abcdefghijklmnop
```

**Important:**
- ✅ Use your REAL Gmail address (replace `your_actual_email@gmail.com`)
- ✅ Use the 16-character App Password (remove ALL spaces)
- ✅ No quotes needed
- ✅ No spaces around `=`

---

## ✅ Step 3: Save and Test

1. **Save the .env file**

2. **Test email:**
   ```powershell
   cd D:\PersonalProjects\server
   npm run test-email
   ```

3. **Expected result:**
   ```
   ✅ SMTP connection successful!
   ✅ Test email sent successfully!
   📬 Check your inbox (and spam folder)
   ```

---

## ⚠️ Common Mistakes

1. **Using regular Gmail password** ❌
   - Must use App Password (16 characters)

2. **Leaving placeholder values** ❌
   - `your_email@gmail.com` won't work
   - `your_app_password` won't work

3. **Spaces in App Password** ❌
   - `abcd efgh` → `abcdefgh` (remove spaces)

4. **Wrong email format** ❌
   - Must be exact Gmail address

---

## Quick Checklist

- [ ] 2-Factor Authentication enabled
- [ ] App Password generated (16 characters)
- [ ] `.env` file opened
- [ ] `EMAIL_USER=` replaced with real email
- [ ] `EMAIL_PASS=` replaced with App Password (no spaces)
- [ ] File saved
- [ ] Test email run: `npm run test-email`
- [ ] Email received ✅

---

## Still Not Working?

1. **Double-check:**
   - Email address is correct (no typos)
   - App Password has no spaces
   - 2FA is enabled

2. **Generate new App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Delete old one, create new

3. **Check .env file:**
   - No extra quotes
   - No spaces around `=`
   - Correct format

