# 🔧 Fix MongoDB Connection Issue

## Problem
Your MongoDB Atlas cluster is rejecting connections because your IP address is not whitelisted.

**Your Current IP Address:** `223.235.140.88`

## Solution: Add Your IP to MongoDB Atlas Whitelist

### Step 1: Go to MongoDB Atlas
1. Go to: https://cloud.mongodb.com/
2. Sign in to your account
3. Select your project/cluster

### Step 2: Network Access
1. Click on **"Network Access"** in the left sidebar (under Security)
2. Click the green **"Add IP Address"** button
3. You have two options:

#### Option A: Add Your Current IP (Recommended for Security)
- Click **"Add Current IP Address"** button
- This will automatically add: `223.235.140.88`
- Click **"Confirm"**

#### Option B: Allow All IPs (Easier for Development)
- Click **"Allow Access from Anywhere"**
- This adds: `0.0.0.0/0`
- ⚠️ **Warning**: Less secure, but easier for development
- Click **"Confirm"**

### Step 3: Wait a Few Minutes
- MongoDB Atlas may take 1-2 minutes to apply the changes
- Wait for the status to show "Active"

### Step 4: Test Connection
Run this command to test:
```powershell
cd server
node scripts/test-db-connection.js
```

You should see: `✅ MongoDB Connected Successfully!`

### Step 5: Restart Your Server
After the IP is whitelisted, restart your backend server:
```powershell
cd server
npm run dev
```

---

## Quick Fix Script

You can also use this PowerShell script to check your IP and get instructions:

```powershell
.\check-mongodb-ip.ps1
```

---

## Still Having Issues?

1. **Check your connection string** in `server/.env`:
   - Should start with: `mongodb+srv://`
   - Should include your username and password
   - Should end with: `/viticare?retryWrites=true&w=majority`

2. **Verify your MongoDB credentials**:
   - Username: `riturancholabs_db_user`
   - Make sure the password is correct

3. **Check MongoDB Atlas Status**:
   - Make sure your cluster is running (not paused)
   - Free tier clusters pause after 1 week of inactivity

---

## After Fixing

Once your IP is whitelisted:
- ✅ Registration will work
- ✅ Login will work
- ✅ All database operations will work

Your connection string is already correct, you just need to whitelist your IP!


