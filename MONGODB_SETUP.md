# MongoDB Setup Guide for VitiCare

## Option 1: MongoDB Atlas (Cloud - Recommended) ⭐ EASIEST

MongoDB Atlas is free and the quickest way to get started!

### Quick Setup Steps:

1. **Sign Up**: Go to https://www.mongodb.com/cloud/atlas/register
2. **Create Free Cluster**: Choose "FREE (M0) Shared" tier
3. **Create Database User**: Username + Password
4. **Network Access**: Click "Allow Access from Anywhere" (for development)
5. **Get Connection String**: Click "Connect" → "Connect your application" → Copy the string
6. **Update .env**: Replace MONGODB_URI in server/.env with your connection string

---

## Option 2: Local MongoDB Installation (Windows)

### Download & Install:

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download the installer

2. **Run Installer**
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Install MongoDB Compass" (GUI tool)
   - Complete installation

3. **Start MongoDB Service**
   ```powershell
   # Check if running
   Get-Service MongoDB
   
   # Start if needed
   Start-Service MongoDB
   ```

4. **Verify Installation**
   ```powershell
   # MongoDB should be running on port 27017
   netstat -ano | findstr :27017
   ```

5. **Update .env**
   ```env
   MONGODB_URI=mongodb://localhost:27017/viticare
   ```

---

## Quick Test

After setup, test connection:
```bash
cd server
npm run dev
```

You should see: "MongoDB Connected: ..."
