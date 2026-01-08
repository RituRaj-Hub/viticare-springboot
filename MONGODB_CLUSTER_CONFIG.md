# MongoDB Atlas - Cluster Configuration Steps

## Current Page: "Deploy your cluster"

You're on the cluster configuration page. Follow these exact steps:

---

## Step 1: Select FREE Tier (IMPORTANT!)

**You see 3 options:**
- M10 ($0.08/hour) - **DON'T SELECT THIS** ❌
- Flex (From $0.011/hour) - **DON'T SELECT THIS** ❌
- **Free** - **SELECT THIS ONE!** ✅

**Action:**
- Click on the **"Free"** option card
- It should highlight/select when clicked
- This is the free tier with:
  - 512 MB Storage
  - Shared RAM
  - Shared vCPU
  - **No credit card required**

---

## Step 2: Configure Cluster Settings

### Cluster Name:
- **Current**: `Cluster0` (default)
- **You can**: Keep it as "Cluster0" OR change to "VitiCare"
- **Note**: You cannot change this later

### Provider:
- **Select**: AWS (should be selected by default)
- This is the recommended option

### Region:
- **Current**: Hyderabad (ap-south-2) - This is good!
- **You can**: Keep this OR select:
  - Mumbai (ap-south-1) - Also good for India
  - Singapore (ap-southeast-1)
- Click the region dropdown if you want to change it

### Tag (Optional):
- **Skip this** - Not needed for now
- Leave it empty

---

## Step 3: Included Features (Keep Defaults)

These should be checked by default:
- ✅ Auto-scale (Storage Scaling, Cluster Tier Scaling)
- ✅ Cloud Backup (Continuous Cloud Backup)

**Action**: Leave these as they are (checked)

---

## Step 4: Quick Setup (Optional)

- **Preload sample dataset**: 
  - **UNCHECK this** (we don't need sample data)
  - Leave it unchecked

---

## Step 5: Create Cluster

1. **Review your selections**:
   - ✅ Free tier selected
   - ✅ AWS provider
   - ✅ Region selected (Hyderabad/Mumbai)
   - ✅ Cluster name set

2. **Click the green "Create Cluster" button** at the bottom

3. **Wait 1-3 minutes** for cluster to be created

---

## What Happens Next

After clicking "Create Cluster":
1. You'll see a progress screen
2. Cluster will be created (1-3 minutes)
3. Then you'll see security setup prompts:
   - Create database user
   - Network access
   - Get connection string

---

## ⚠️ IMPORTANT REMINDERS

- **MUST select "Free" tier** - Don't select M10 or Flex (those cost money)
- **No credit card needed** for Free tier
- **Wait for cluster to finish** before proceeding
- **Save your password** when you create the database user

---

## Quick Checklist

- [ ] Selected "Free" tier (not M10 or Flex)
- [ ] Provider: AWS
- [ ] Region: Hyderabad or Mumbai
- [ ] Cluster name: Cluster0 or VitiCare
- [ ] Preload sample dataset: UNCHECKED
- [ ] Clicked "Create Cluster"
- [ ] Waiting for cluster to be created

