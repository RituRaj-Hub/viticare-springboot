# 📧 Google Workspace Email Setup - Step by Step

## Complete Guide to Get Official Email (e.g., admin@yourdomain.com)

---

## Part 1: Sign Up for Google Workspace

### Step 1: Go to Google Workspace

1. **Visit:** https://workspace.google.com/
2. **Click:** "Get Started" or "Start Free Trial"
3. **Choose:** "For Business" or "For Personal Use"

### Step 2: Start Free Trial

1. **Click:** "Start Free Trial" button
2. **Select Plan:**
   - **Business Starter** - $6/user/month (14-day free trial)
   - **Business Standard** - $12/user/month (14-day free trial)
   - **Business Plus** - $18/user/month (14-day free trial)
   
   **Recommendation:** Start with **Business Starter** (cheapest, includes email)

3. **Click:** "Get Started"

### Step 3: Enter Business Information

1. **Business Name:** Enter your business name (e.g., "VitiCare")
2. **Number of Employees:** Select (1-10 is fine for start)
3. **Country/Region:** Select your country
4. **Click:** "Next"

### Step 4: Enter Your Details

1. **First Name:** Your first name
2. **Last Name:** Your last name
3. **Email:** Your current email (for account verification)
4. **Click:** "Next"

### Step 5: Verify Your Email

1. **Check your email** for verification code
2. **Enter the code** in the verification field
3. **Click:** "Verify"

---

## Part 2: Domain Setup

### Option A: Use Existing Domain

If you already have a domain (e.g., viticare.com):

1. **Select:** "Yes, I have one I can use"
2. **Enter your domain:** e.g., `viticare.com`
3. **Click:** "Next"
4. **Verify domain ownership** (see Step 6 below)

### Option B: Buy New Domain

If you don't have a domain:

1. **Select:** "No, I need one"
2. **Search for domain:** e.g., "viticare"
3. **Choose domain:** Select from available options
4. **Add to cart and purchase**
5. **Domain will be automatically configured**

---

## Part 3: Verify Domain Ownership

### Step 6: Verify Domain

Google will ask you to verify domain ownership. Choose one method:

#### Method 1: Add TXT Record (Recommended)

1. **Copy the TXT record** Google provides
   - Example: `google-site-verification=abc123xyz`

2. **Go to your domain registrar** (GoDaddy, Namecheap, etc.)

3. **Add DNS Record:**
   - **Type:** TXT
   - **Name/Host:** @ (or leave blank)
   - **Value:** Paste the verification code
   - **TTL:** 3600 (or default)

4. **Save** and wait 5-10 minutes

5. **Go back to Google Workspace** and click "Verify"

#### Method 2: Add HTML File

1. **Download** the HTML file Google provides
2. **Upload** to your website's root directory
3. **Click "Verify"** in Google Workspace

#### Method 3: Add Meta Tag

1. **Copy** the meta tag Google provides
2. **Add** to your website's homepage `<head>` section
3. **Click "Verify"** in Google Workspace

---

## Part 4: Create Email Accounts

### Step 7: Create Admin Email

1. **Go to:** Google Workspace Admin Console
   - URL: https://admin.google.com/

2. **Navigate to:** Users → Add new user

3. **Fill in details:**
   - **First Name:** Admin
   - **Last Name:** User
   - **Email:** admin (will become admin@yourdomain.com)
   - **Password:** Create strong password (SAVE IT!)
   - **Confirm Password:** Re-enter

4. **Click:** "Add New User"

5. **Note the email:** `admin@yourdomain.com`

### Step 8: Create Additional Emails (Optional)

Create more emails if needed:
- `mentor@yourdomain.com`
- `support@yourdomain.com`
- `info@yourdomain.com`

**Steps:**
1. **Users → Add new user**
2. **Enter details** for each email
3. **Create password** for each

---

## Part 5: Enable SMTP Access

### Step 9: Enable SMTP for Email

1. **Go to:** Google Workspace Admin Console
   - https://admin.google.com/

2. **Navigate to:** Apps → Google Workspace → Gmail

3. **Click:** "User settings"

4. **Scroll to:** "SMTP relay service"

5. **Enable:** "Allow users to send mail through an external SMTP server"

6. **Save changes**

### Step 10: Enable "Less Secure Apps" (If Needed)

**Note:** Google may require App Password instead. Skip this if using App Password.

1. **Go to:** https://admin.google.com/
2. **Navigate to:** Security → Less secure app access
3. **Enable:** "Allow users to manage their access to less secure apps"
4. **Save**

---

## Part 6: Generate App Password

### Step 11: Create App Password for SMTP

1. **Sign in to Google Account:**
   - Go to: https://myaccount.google.com/
   - Use your admin email: `admin@yourdomain.com`

2. **Go to Security:**
   - Click: "Security" in left menu

3. **Enable 2-Step Verification:**
   - Click: "2-Step Verification"
   - Follow steps to enable (if not already enabled)

4. **Create App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Or: Security → 2-Step Verification → App Passwords

5. **Generate Password:**
   - **Select app:** Mail
   - **Select device:** Other (Custom name)
   - **Name:** VitiCare Server
   - **Click:** "Generate"

6. **Copy the 16-character password:**
   - Example: `abcd efgh ijkl mnop`
   - **Remove spaces:** `abcdefghijklmnop`
   - **SAVE THIS PASSWORD!** (You can only see it once)

---

## Part 7: Configure VitiCare Application

### Step 12: Update .env File

1. **Open:** `D:\PersonalProjects\server\.env`

2. **Update email settings:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=admin@yourdomain.com
   EMAIL_PASS=abcdefghijklmnop
   MENTOR_EMAIL=mentor@yourdomain.com
   ADMIN_EMAIL=admin@yourdomain.com
   ```

   **Replace:**
   - `yourdomain.com` with your actual domain
   - `abcdefghijklmnop` with your App Password (no spaces)

3. **Save the file**

### Step 13: Test Email Configuration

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

## Part 8: Create Admin User in VitiCare

### Step 14: Create Admin Account

```powershell
cd D:\PersonalProjects\server
npm run create-admin
```

**Enter:**
- **Name:** Admin User
- **Email:** admin@yourdomain.com (your Google Workspace email)
- **Phone:** Your phone number
- **City:** Your city
- **Password:** Choose strong password

---

## Part 9: Login and Access

### Step 15: Login as Admin

1. **Start application:**
   ```powershell
   # Terminal 1: Backend
   cd server
   npm run dev
   
   # Terminal 2: Frontend
   cd client
   npm run dev
   ```

2. **Go to:** http://localhost:5173/login

3. **Login with:**
   - **Email:** admin@yourdomain.com
   - **Password:** Your password (from create-admin)

4. **Access Admin Dashboard:**
   - After login, go to: http://localhost:5173/admin
   - View all client data in "Clients" tab
   - View all bookings in "Bookings" tab

---

## Quick Reference

### Google Workspace SMTP Settings:
```
Host: smtp.gmail.com
Port: 587
Security: TLS/STARTTLS
Username: admin@yourdomain.com
Password: App Password (16 characters, no spaces)
```

### .env Configuration:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=admin@yourdomain.com
EMAIL_PASS=your-app-password-no-spaces
```

### Important URLs:
- **Google Workspace Admin:** https://admin.google.com/
- **App Passwords:** https://myaccount.google.com/apppasswords
- **Account Security:** https://myaccount.google.com/security

---

## Troubleshooting

### Can't Verify Domain?
- Wait 24-48 hours for DNS propagation
- Double-check TXT record is correct
- Try different verification method

### SMTP Not Working?
- Verify App Password is correct (no spaces)
- Check 2-Step Verification is enabled
- Verify email address is correct
- Test with: `npm run test-email`

### Can't Create App Password?
- Enable 2-Step Verification first
- Make sure you're signed in with Google Workspace account
- Try generating new App Password

### Email Goes to Spam?
- Check spam folder
- Mark as "Not Spam"
- Verify SPF/DKIM records (advanced)

---

## Cost Information

### Google Workspace Pricing:
- **Business Starter:** $6/user/month (14-day free trial)
- **Business Standard:** $12/user/month (14-day free trial)
- **Business Plus:** $18/user/month (14-day free trial)

**Note:** Free trial for 14 days, then paid subscription required.

---

## Checklist

- [ ] Signed up for Google Workspace
- [ ] Verified domain ownership
- [ ] Created admin@yourdomain.com email
- [ ] Enabled 2-Step Verification
- [ ] Generated App Password
- [ ] Updated server/.env with email settings
- [ ] Tested email: `npm run test-email`
- [ ] Created admin user: `npm run create-admin`
- [ ] Logged in as admin
- [ ] Accessed Admin Dashboard

---

## Summary

1. **Sign up:** https://workspace.google.com/
2. **Verify domain:** Add TXT record
3. **Create email:** admin@yourdomain.com
4. **Get App Password:** https://myaccount.google.com/apppasswords
5. **Update .env:** Add SMTP settings
6. **Test:** `npm run test-email`
7. **Create admin:** `npm run create-admin`
8. **Login:** Use admin@yourdomain.com

---

## Need Help?

- **Google Workspace Support:** https://support.google.com/a
- **SMTP Settings:** https://support.google.com/a/answer/176600
- **App Passwords:** https://support.google.com/accounts/answer/185833

