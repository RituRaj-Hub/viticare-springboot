# 📺 Where to See Backend Console

## How to View Backend Console Output

The backend console shows all server logs, including email sending status.

---

## Option 1: Check if Server is Already Running

### In VS Code / Cursor:
1. **Look at the bottom panel** (Terminal)
2. **Check for a terminal tab** showing:
   - `cd server`
   - `npm run dev`
   - Server logs

### In PowerShell/Command Prompt:
1. **Look for an open terminal window**
2. **Should show:**
   ```
   Server running on port 5000
   MongoDB Connected: ...
   ```

---

## Option 2: Start Backend Server (If Not Running)

### In VS Code / Cursor Terminal:

1. **Open Terminal:**
   - Press: `Ctrl + `` (backtick)
   - Or: View → Terminal

2. **Navigate to server:**
   ```powershell
   cd server
   ```

3. **Start server:**
   ```powershell
   npm run dev
   ```

4. **You'll see:**
   ```
   Server running on port 5000
   MongoDB Connected: ...
   ```

---

## Option 3: New PowerShell Window

1. **Open new PowerShell:**
   - Press `Win + X`
   - Select "Windows PowerShell" or "Terminal"

2. **Navigate to project:**
   ```powershell
   cd D:\PersonalProjects\server
   ```

3. **Start server:**
   ```powershell
   npm run dev
   ```

4. **Keep this window open** - this is your backend console!

---

## What You'll See in Console

### When Server Starts:
```
Server running on port 5000
MongoDB Connected: viticare.pcwvfyl.mongodb.net
```

### When Client Registers:
```
✅ Registration email sent successfully to: client@email.com
✅ New user notification email sent successfully
```

### When Client Books:
```
✅ Client email sent successfully to: client@email.com
✅ Mentor email sent successfully
✅ Admin email sent successfully
```

### If Email Not Configured:
```
⚠️  Email not configured. EMAIL_USER and EMAIL_PASS required in .env
📧 Would send email to: client@email.com
```

### If Email Error:
```
❌ Error sending registration email: Invalid login
```

---

## Quick Start Command

**Copy and paste this in a new terminal:**
```powershell
cd D:\PersonalProjects\server
npm run dev
```

**This will:**
- Start the backend server
- Show all console output
- Display email sending status

---

## Tips

1. **Keep Terminal Visible:**
   - Don't close the terminal window
   - Keep it open to see logs

2. **Watch for Email Messages:**
   - Look for ✅ or ❌ symbols
   - These show email status

3. **If Server Already Running:**
   - Check existing terminal windows
   - Look for "Server running on port 5000"

---

## Summary

**Backend Console = Terminal where `npm run dev` is running**

**To see it:**
1. Open terminal (VS Code/Cursor or PowerShell)
2. Run: `cd server && npm run dev`
3. Watch the output!

**That's where you'll see all email messages!** 📧

