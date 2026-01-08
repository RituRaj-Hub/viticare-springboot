# 📧 Free Email Options for VitiCare (No Payment)

## Why Temp Mail Won't Work

**Temporary email services (temp-mail.org, etc.) can ONLY receive emails, NOT send them.**

For VitiCare to send booking confirmation emails, you need:
- ✅ SMTP server (for sending emails)
- ✅ Real email account with SMTP access
- ❌ Temp mail = Receive only, no sending

---

## ✅ Best Free Options (No Payment Required)

### Option 1: Gmail (Recommended - Easiest)

**Pros:**
- ✅ Free forever
- ✅ Easy setup
- ✅ 500 emails/day (plenty for testing)
- ✅ Reliable

**Setup:**
1. Use your existing Gmail
2. Enable 2FA
3. Generate App Password
4. Update .env

**Guide:** See `USE_PERSONAL_GMAIL.md`

---

### Option 2: Outlook/Hotmail (Free)

**Pros:**
- ✅ Free forever
- ✅ 300 emails/day
- ✅ No App Password needed (usually)
- ✅ Professional looking

**Setup:**

1. **Sign up:** https://outlook.live.com/
   - Or use existing Outlook/Hotmail account

2. **Update .env:**
   ```env
   EMAIL_HOST=smtp.office365.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@outlook.com
   EMAIL_PASS=your-outlook-password
   MENTOR_EMAIL=your-email@outlook.com
   ADMIN_EMAIL=your-email@outlook.com
   ```

3. **Test:**
   ```powershell
   npm run test-email
   ```

**Note:** May need to enable "Less secure apps" or use App Password if 2FA is enabled.

---

### Option 3: Zoho Mail (Free)

**Pros:**
- ✅ Free forever
- ✅ 25 emails/day (free tier)
- ✅ Professional domain support (paid)
- ✅ Good for business

**Setup:**

1. **Sign up:** https://www.zoho.com/mail/
2. **Verify email**
3. **Generate App Password:**
   - Settings → Security → App Passwords

4. **Update .env:**
   ```env
   EMAIL_HOST=smtp.zoho.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@zoho.com
   EMAIL_PASS=your-app-password
   MENTOR_EMAIL=your-email@zoho.com
   ADMIN_EMAIL=your-email@zoho.com
   ```

---

### Option 4: Yahoo Mail (Free)

**Pros:**
- ✅ Free forever
- ✅ 500 emails/day
- ✅ Easy setup

**Setup:**

1. **Use existing Yahoo account** or sign up
2. **Generate App Password:**
   - Account Security → Generate App Password

3. **Update .env:**
   ```env
   EMAIL_HOST=smtp.mail.yahoo.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@yahoo.com
   EMAIL_PASS=your-app-password
   MENTOR_EMAIL=your-email@yahoo.com
   ADMIN_EMAIL=your-email@yahoo.com
   ```

---

## 🎯 Recommended: Use Gmail (Easiest)

**Why Gmail?**
- Most people already have it
- Best documentation
- Most reliable
- Easy App Password setup

**Quick Setup:**
1. Go to: https://myaccount.google.com/apppasswords
2. Generate App Password
3. Update .env with your Gmail
4. Done!

---

## 📝 Complete .env Example (Gmail)

```env
# Server
PORT=5000
MONGODB_URI=mongodb+srv://...

# Email (Your Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=yourname@gmail.com
EMAIL_PASS=abcdefghijklmnop

# All notifications go to your Gmail
MENTOR_EMAIL=yourname@gmail.com
ADMIN_EMAIL=yourname@gmail.com

# Other
JWT_SECRET=...
FRONTEND_URL=http://localhost:5173
```

---

## 🔄 Alternative: Use Different Emails for Different Roles

You can use different free emails for different purposes:

```env
# Sending emails (use Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=yourname@gmail.com
EMAIL_PASS=your-app-password

# Mentor notifications (use Outlook)
MENTOR_EMAIL=yourname@outlook.com

# Admin notifications (use Yahoo)
ADMIN_EMAIL=yourname@yahoo.com
```

**Note:** All emails will be SENT FROM your Gmail, but notifications can go to different addresses.

---

## ⚠️ Important Notes

### Email Limits (Free Accounts):
- **Gmail:** 500 emails/day
- **Outlook:** 300 emails/day
- **Zoho:** 25 emails/day (free)
- **Yahoo:** 500 emails/day

**For testing/learning:** All are more than enough!

### For Production Later:
- Consider Google Workspace ($6/month)
- Or use professional email service
- Or upgrade to paid Zoho

---

## 🚫 Why Temp Mail Doesn't Work

**Temp Mail Services:**
- ✅ Can receive emails
- ❌ Cannot send emails (no SMTP)
- ❌ No authentication
- ❌ Temporary (emails deleted after time)

**VitiCare Needs:**
- ✅ SMTP server to SEND emails
- ✅ Authentication (username/password)
- ✅ Permanent email address

**Result:** Temp mail = ❌ Won't work for sending

---

## ✅ Quick Setup (Gmail - Recommended)

### Step 1: Get App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Generate password
3. Copy 16-character code

### Step 2: Update .env
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
```

### Step 3: Test
```powershell
npm run test-email
```

### Step 4: Done!
- Client emails → Sent to clients
- Mentor emails → Sent to your Gmail
- Admin emails → Sent to your Gmail

---

## 📊 Comparison Table

| Service | Free | Setup | Daily Limit | Best For |
|---------|------|-------|-------------|----------|
| **Gmail** | ✅ | Easy | 500 | Learning/Testing |
| **Outlook** | ✅ | Easy | 300 | Learning/Testing |
| **Yahoo** | ✅ | Medium | 500 | Learning/Testing |
| **Zoho** | ✅ | Medium | 25 | Learning (limited) |
| **Temp Mail** | ✅ | N/A | 0 | ❌ Won't work |

---

## 🎯 Recommendation

**For Learning/Testing:**
1. **Use Gmail** (easiest, most reliable)
2. Or **Outlook** (if you prefer)
3. Both are free forever
4. Both work perfectly for testing

**For Production (Later):**
- Upgrade to Google Workspace
- Or use professional email service
- Just change email in .env (no code changes)

---

## Quick Checklist

- [ ] Choose free email service (Gmail recommended)
- [ ] Get App Password (if needed)
- [ ] Update `server/.env`
- [ ] Test: `npm run test-email`
- [ ] Make test booking
- [ ] Verify emails received

---

## Summary

**❌ Temp Mail:** Won't work (can't send emails)

**✅ Free Options:**
1. **Gmail** - Best choice (easiest)
2. **Outlook** - Good alternative
3. **Yahoo** - Also works
4. **Zoho** - Limited (25/day)

**Recommendation:** Use Gmail - it's free, easy, and works perfectly for learning!

---

## Need Help?

- **Gmail Setup:** See `USE_PERSONAL_GMAIL.md`
- **Test Email:** `npm run test-email`
- **Update .env:** Use `.\update-email.ps1` script

