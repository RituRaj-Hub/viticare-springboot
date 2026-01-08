# 📧 Complete Email Flow Summary

## ✅ Now Working: Registration + Booking Emails

### When Client Registers:

1. **Client receives email:**
   - ✅ **To:** Client's email
   - ✅ **Subject:** "Welcome to VitiCare - Your Healing Journey Begins"
   - ✅ **Contains:** Welcome message, account details, how to book

2. **You receive email (Admin notification):**
   - ✅ **To:** Your email (ritulearning0801@gmail.com)
   - ✅ **Subject:** "New User Registration - [Client Name]"
   - ✅ **Contains:** Client details (name, email, phone, city, role)

---

### When Client Books a Session:

1. **Client receives email:**
   - ✅ **To:** Client's email
   - ✅ **Subject:** "Your Healing Session is Confirmed - VitiCare"
   - ✅ **Contains:** Booking details, date, time, venue, payment info

2. **You receive email (Mentor notification):**
   - ✅ **To:** Your email (MENTOR_EMAIL in .env)
   - ✅ **Subject:** "New Booking - [Date] at [Time]"
   - ✅ **Contains:** Client details + session info

3. **You receive email (Admin notification):**
   - ✅ **To:** Your email (ADMIN_EMAIL in .env)
   - ✅ **Subject:** "New Booking & Payment - [Client Name]"
   - ✅ **Contains:** All booking and payment details

---

## 📊 Email Summary

| Action | Client Email? | Your Email? |
|--------|--------------|-------------|
| **Registration** | ✅ Yes (Welcome) | ✅ Yes (New user notification) |
| **Booking** | ✅ Yes (Confirmation) | ✅ Yes (2 emails: Mentor + Admin) |

---

## 🔧 Update Your .env

Make sure these are set to your email:

```env
EMAIL_USER=ritulearning0801@gmail.com
EMAIL_PASS=your-app-password
MENTOR_EMAIL=ritulearning0801@gmail.com
ADMIN_EMAIL=ritulearning0801@gmail.com
```

**Then you'll receive:**
- ✅ New user registration notifications
- ✅ Booking notifications (mentor + admin)

---

## 📬 What You'll Receive

### Per Registration:
- 1 email: New user notification

### Per Booking:
- 2 emails: Mentor notification + Admin notification

**Total:** 3 emails per booking (1 to client, 2 to you)

---

## ✅ Everything is Set Up!

Now when:
- ✅ Client registers → Client gets welcome email + You get notification
- ✅ Client books → Client gets confirmation + You get 2 notifications

All emails are working! 🎉

