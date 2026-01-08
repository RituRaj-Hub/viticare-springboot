# 🔧 Fix: Port 5000 Already in Use

## Error:
```
Error: listen EADDRINUSE: address already in use :::5000
[nodemon] app crashed - waiting for file changes before starting...
```

## Problem:
Port 5000 is already being used by another process (probably a previous server instance).

---

## ✅ Quick Fix (Choose One)

### Option 1: Stop Existing Server (Recommended)

1. **Find the terminal running the server**
   - Look for terminal with "npm run dev" or "Server running on port 5000"
   - It might be in VS Code/Cursor or a separate PowerShell window

2. **Stop it:**
   - Press `Ctrl + C` in that terminal

3. **Start fresh:**
   ```powershell
   cd D:\PersonalProjects\server
   npm run dev
   ```

---

### Option 2: Kill Process on Port 5000

1. **Find the process:**
   ```powershell
   Get-NetTCPConnection -LocalPort 5000
   ```

2. **Kill it:**
   ```powershell
   $pid = (Get-NetTCPConnection -LocalPort 5000).OwningProcess
   Stop-Process -Id $pid -Force
   ```

3. **Start server:**
   ```powershell
   npm run dev
   ```

---

### Option 3: Use Different Port

1. **Change port in `.env`:**
   ```env
   PORT=5001
   ```

2. **Update frontend API URL:**
   - In `client/src/utils/api.js` or wherever API base URL is set
   - Change from `http://localhost:5000` to `http://localhost:5001`

3. **Restart both servers**

---

## ✅ Verify Fix

After fixing, you should see:
```
Server running on port 5000
MongoDB Connected: ...
```

**NOT:**
```
Error: listen EADDRINUSE
[nodemon] app crashed
```

---

## 🎯 Summary

**Error:** Port 5000 already in use  
**Cause:** Previous server instance still running  
**Fix:** Stop existing server (Ctrl+C) or kill process  
**Result:** Server starts successfully

---

## 💡 Prevention

Always stop the server properly:
- Press `Ctrl + C` before closing terminal
- Don't close terminal while server is running
- Check for running processes before starting new server

