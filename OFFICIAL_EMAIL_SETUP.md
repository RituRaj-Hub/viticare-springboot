# 📧 Official Email Setup Guide

## Using Official Email Domain (e.g., @viticare.com)

If you have an official email domain, you can use it instead of Gmail.

---

## Option 1: Gmail with Custom Domain (Google Workspace)

If you have Google Workspace (formerly G Suite):

### Setup:
1. **Sign in to Google Workspace Admin**
2. **Go to:** Apps → Google Workspace → Gmail
3. **Enable SMTP** for your domain
4. **Create App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Generate password for your official email

### Update .env:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=admin@viticare.com
EMAIL_PASS=your-app-password
```

---

## Option 2: Other Email Providers (Outlook, Zoho, etc.)

### For Outlook/Office 365:
```env
EMAIL_HOST=smtp.office365.com
EMAIL_PORT=587
EMAIL_USER=admin@viticare.com
EMAIL_PASS=your-password
```

### For Zoho Mail:
```env
EMAIL_HOST=smtp.zoho.com
EMAIL_PORT=587
EMAIL_USER=admin@viticare.com
EMAIL_PASS=your-password
```

### For Custom SMTP:
```env
EMAIL_HOST=mail.yourdomain.com
EMAIL_PORT=587
EMAIL_USER=admin@yourdomain.com
EMAIL_PASS=your-password
```

---

## Option 3: Email Service Providers

### SendGrid:
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=your-sendgrid-api-key
```

### Mailgun:
```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@yourdomain.com
EMAIL_PASS=your-mailgun-password
```

---

## Testing Official Email

After updating `.env` with your official email:

```powershell
cd server
npm run test-email
```

---

## Important Notes:

1. **SMTP Settings:** Check with your email provider for correct SMTP settings
2. **Port:** Usually 587 (TLS) or 465 (SSL)
3. **Authentication:** May need App Password or API key
4. **Firewall:** Ensure SMTP ports are not blocked

---

## Need Help Finding SMTP Settings?

- **Google Workspace:** https://support.google.com/a/answer/176600
- **Outlook/Office 365:** https://support.microsoft.com/en-us/office/pop-imap-and-smtp-settings-8361e398-8af4-4e97-b147-6c6c4ac95353
- **Zoho:** https://www.zoho.com/mail/help/zoho-mail-smtp-config.html

