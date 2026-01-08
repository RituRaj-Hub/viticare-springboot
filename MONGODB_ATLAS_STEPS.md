# MongoDB Atlas - Step by Step Guide

## Current Step: Create Cluster

You're at the "Create a cluster" page. Follow these exact steps:

### Step 1: Choose Cloud Provider
- **Select**: AWS (Amazon Web Services)
- This is the default and recommended option

### Step 2: Choose Region
- **Select**: A region close to you
- **Recommended for India**: 
  - Mumbai (ap-south-1)
  - Singapore (ap-southeast-1)
- Click on the region dropdown and select one

### Step 3: Choose Cluster Tier
- **IMPORTANT**: Make sure you select **"FREE (M0) Shared"**
- This is the free tier - no credit card needed
- It should be the default option
- **DO NOT** select any paid tiers

### Step 4: Cluster Name (Optional)
- You can leave the default name or change it to "VitiCare"
- This doesn't affect functionality

### Step 5: Click "Create"
- Click the green **"Create"** or **"Create Cluster"** button
- Wait 1-3 minutes for the cluster to be created
- You'll see a progress indicator

### After Cluster is Created:

1. **Create Database User**:
   - You'll see a security prompt
   - Username: `viticare_user`
   - Password: Create a strong password (SAVE IT!)
   - Click "Create User"

2. **Network Access**:
   - Click "Add My Current IP Address" or
   - Click "Allow Access from Anywhere" (for development)
   - Click "Finish and Close"

3. **Get Connection String**:
   - Click "Connect" button on your cluster
   - Choose "Connect your application"
   - Select "Node.js" and version "5.5 or later"
   - Copy the connection string (looks like: mongodb+srv://...)

4. **Update .env File**:
   - Run: `.\complete-setup.ps1`
   - Paste the connection string
   - Or manually edit `server/.env`

---

## Quick Checklist:
- [ ] Selected AWS as provider
- [ ] Selected region (Mumbai/Singapore)
- [ ] Selected FREE (M0) tier
- [ ] Clicked "Create"
- [ ] Waited for cluster to be created
- [ ] Created database user
- [ ] Allowed network access
- [ ] Got connection string
- [ ] Updated .env file

