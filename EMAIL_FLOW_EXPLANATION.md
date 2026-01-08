# 📧 Email Flow - What Happens When?

## Current Email Flow

### ❌ Registration: NO Emails Sent (Currently)

When a client registers:
- ✅ Account is created
- ✅ User can login
- ❌ **NO email sent to client**
- ❌ **NO email sent to you (admin)**

**This is the current behavior.**

---

### ✅ Booking: YES Emails Sent

When a client books a session and payment is confirmed:

1. **Client receives email:**
   - ✅ Sent TO: Client's email
   - ✅ Subject: "Your Healing Session is Confirmed - VitiCare"
   - ✅ Contains: Booking details, date, time, venue, payment info

2. **You receive email (Mentor notification):**
   - ✅ Sent TO: Your email (MENTOR_EMAIL in .env)
   - ✅ Subject: "New Booking - [Date] at [Time]"
   - ✅ Contains: Client details (name, email, phone, city) + session info

3. **You receive email (Admin notification):**
   - ✅ Sent TO: Your email (ADMIN_EMAIL in .env)
   - ✅ Subject: "New Booking & Payment - [Client Name]"
   - ✅ Contains: All booking and payment details

**So when booking: Client gets email + You get 2 emails (mentor + admin)**

---

## Want Registration Emails Too?

I can add registration emails so:

### When Client Registers:
1. **Client receives:** Welcome email
2. **You receive:** New user registration notification

Would you like me to add this feature?

---

## Current Email Summary

| Action | Client Email? | Admin/Mentor Email? |
|--------|--------------|---------------------|
| **Registration** | ❌ No | ❌ No |
| **Booking** | ✅ Yes | ✅ Yes (2 emails) |

---

## What You'll Receive

### When Client Books:

**Email 1: Mentor Notification**
- To: Your email (ritulearning0801@gmail.com)
- Subject: "New Booking - [Date] at [Time]"
- Contains:
  - Client name, email, phone, city
  - Session date, time, type
  - Venue (if offline)
  - Current bookings count

**Email 2: Admin Notification**
- To: Your email (ritulearning0801@gmail.com)
- Subject: "New Booking & Payment - [Client Name]"
- Contains:
  - Client details
  - Booking details
  - Payment information
  - Payment status

**So you'll get 2 emails per booking!**

---

## Your Current .env Setup

Based on your configuration:
```env
EMAIL_USER=ritulearning0801@gmail.com
MENTOR_EMAIL=your-email@gmail.com  (needs update)
ADMIN_EMAIL=your-email@gmail.com  (needs update)
```

**Update these to your email:**
```env
MENTOR_EMAIL=ritulearning0801@gmail.com
ADMIN_EMAIL=ritulearning0801@gmail.com
```

Then you'll receive all notifications at ritulearning0801@gmail.com

---

## Summary

**Registration:**
- ❌ No emails currently
- Can add if you want

**Booking:**
- ✅ Client gets confirmation email
- ✅ You get 2 notification emails (mentor + admin)

**Want registration emails?** I can add them! Just let me know.

