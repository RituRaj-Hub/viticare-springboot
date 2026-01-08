# MongoDB Atlas - What to Do Next

## Current Status
You've clicked "Create" on the cluster. Now follow these steps:

---

## Step 1: Wait for Cluster Creation (1-3 minutes)
- You'll see a progress indicator
- Wait until you see "Cluster is ready" or similar message
- The cluster name will appear in your dashboard

---

## Step 2: Create Database User

After cluster is ready, you'll see security prompts:

1. **Username & Password** section:
   - **Username**: Type `viticare_user` (or any username you prefer)
   - **Password**: 
     - Click "Autogenerate Secure Password" OR
     - Create your own strong password
     - **IMPORTANT**: SAVE THE PASSWORD! You'll need it for the connection string
   - Click **"Create User"** button

---

## Step 3: Network Access (Where Can You Connect From)

1. You'll see "Where would you like to connect from?" section
2. **Choose one of these options**:

   **Option A: Allow from Anywhere (Easiest for Development)**
   - Click **"Add My Current IP Address"** 
   - OR Click **"Allow Access from Anywhere"**
   - This adds `0.0.0.0/0` (all IPs)
   - Click **"Finish and Close"** or **"Add IP Address"**

   **Option B: Add Specific IP (More Secure)**
   - Click "Add IP Address"
   - Enter your current IP
   - Click "Add"

---

## Step 4: Get Connection String

1. Click the **"Connect"** button (green button) on your cluster
2. You'll see connection options - choose:
   - **"Connect your application"** (not "Connect with MongoDB Shell")
3. Select:
   - **Driver**: Node.js
   - **Version**: 5.5 or later
4. **Copy the connection string**
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - **IMPORTANT**: Replace `<password>` with your actual password!

---

## Step 5: Update Connection String

Your connection string should look like:
```
mongodb+srv://viticare_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

**Key points**:
- Replace `YOUR_PASSWORD` with the password you created
- Add `/viticare` before the `?` (this is the database name)
- If password has special characters, URL encode them:
  - `@` becomes `%40`
  - `#` becomes `%23`
  - `$` becomes `%24`
  - etc.

---

## Step 6: Update .env File

Run this command:
```powershell
.\complete-setup.ps1
```

Paste your connection string when prompted.

OR manually edit `server/.env`:
```
MONGODB_URI=mongodb+srv://viticare_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

---

## Quick Checklist

- [ ] Cluster created (wait for it to finish)
- [ ] Database user created (username + password saved)
- [ ] Network access configured (allowed from anywhere or your IP)
- [ ] Connection string copied
- [ ] Password replaced in connection string
- [ ] `/viticare` added to connection string (database name)
- [ ] .env file updated
- [ ] Backend server started
- [ ] MongoDB connected successfully

---

## After Setup

1. Start backend: `cd server && npm run dev`
2. Look for: "MongoDB Connected: ..."
3. Create users: `npm run create-users`
4. Create slots: `npm run create-slots`
5. Test the app!

