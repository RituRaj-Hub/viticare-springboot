# MongoDB Setup Instructions for VitiCare

## Quick Setup - MongoDB Atlas (Recommended - 5 minutes)

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email (free account)
3. Verify your email

### Step 2: Create a Free Cluster
1. After login, click **"Build a Database"**
2. Choose **"FREE (M0) Shared"** cluster
3. Select a cloud provider: **AWS** (recommended)
4. Choose a region closest to you (e.g., Mumbai, Singapore)
5. Name your cluster: **VitiCare** (or any name)
6. Click **"Create"** (takes 1-3 minutes)

### Step 3: Create Database User
1. Choose **"Username and Password"** authentication
2. Username: `viticare_user` (or your choice)
3. Password: Create a strong password (SAVE IT!)
4. Click **"Create User"**

### Step 4: Configure Network Access
1. Click **"Network Access"** in left menu
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds `0.0.0.0/0` (all IPs)
   - For production, use specific IPs
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Click **"Database"** in left menu
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** and version **"5.5 or later"**
5. Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### Step 6: Update .env File
Replace the connection string in `server/.env`:
```
MONGODB_URI=mongodb+srv://viticare_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

Replace:
- `viticare_user` with your username
- `YOUR_PASSWORD` with your password (URL encode special characters)
- `cluster0.xxxxx` with your cluster name
- Add `/viticare` before `?` for database name

### Step 7: Test Connection
Run the server and check if it connects:
```bash
cd server
npm run dev
```

You should see: "MongoDB Connected: ..."

---

## Alternative: Local MongoDB Installation

### For Windows:
1. Download: https://www.mongodb.com/try/download/community
2. Run installer
3. Choose "Complete" installation
4. Check "Install MongoDB as a Service"
5. Install MongoDB Compass (optional GUI)

Then update `.env`:
```
MONGODB_URI=mongodb://localhost:27017/viticare
```

---

## Create Initial Users

After MongoDB is connected, create admin and mentor users:

```bash
cd server
npm run create-users
```

This creates:
- Admin: admin@viticare.com / admin123
- Mentor: mentor@viticare.com / mentor123

---

## Troubleshooting

- **Connection failed**: Check your IP is whitelisted in Atlas
- **Authentication error**: Verify username/password in connection string
- **Network error**: Check internet connection and firewall

