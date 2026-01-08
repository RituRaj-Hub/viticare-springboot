# MongoDB Atlas - Connection Security Setup

## Current Popup: "Connect to VitiCare"

You're at the connection security setup. Here's what to do:

---

## Step 1: Save Your Credentials (CRITICAL!)

**Your auto-generated credentials:**
- **Username**: `riturancholabs_db_user`
- **Password**: `WYZNXfvKqCumkN9P`

**ACTION:**
1. **COPY THE PASSWORD NOW!** 
   - Click "Show" if it's hidden
   - Copy: `WYZNXfvKqCumkN9P`
   - Save it in a text file or note app
   - **YOU WILL NEED THIS!**

2. **Username**: `riturancholabs_db_user` (already visible)

---

## Step 2: IP Address (Already Done!)

✅ **Your IP address (223.235.60.89) is already added**
- This means you can connect from your current location
- No action needed here
- You can add more IPs later if needed

---

## Step 3: Choose Your Option

### Option A: Use Auto-Generated Credentials (Recommended)
- **Username**: `riturancholabs_db_user`
- **Password**: `WYZNXfvKqCumkN9P`
- **Action**: Just proceed (credentials are already set)

### Option B: Create Your Own Credentials
- Click "Edit" button next to username/password
- Create custom username (e.g., `viticare_user`)
- Create custom password
- **Remember to save the new password!**

**Recommendation**: Use the auto-generated ones (easier)

---

## Step 4: Click Button to Proceed

**Click**: **"Choose a connection method"** button

This will take you to the next step where you'll:
- Get the connection string
- Copy it for your .env file

---

## Step 5: After Clicking

You'll see connection method options:
1. Choose **"Connect your application"**
2. Select **"Node.js"** and version **"5.5 or later"**
3. Copy the connection string
4. Replace `<password>` with: `WYZNXfvKqCumkN9P`
5. Add `/viticare` before the `?` (database name)

---

## Your Connection String Will Be:

```
mongodb+srv://riturancholabs_db_user:WYZNXfvKqCumkN9P@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority
```

Replace:
- `cluster0.xxxxx` with your actual cluster name
- Make sure password is: `WYZNXfvKqCumkN9P`
- Add `/viticare` before the `?`

---

## Quick Checklist

- [ ] Password copied and saved: `WYZNXfvKqCumkN9P`
- [ ] Username noted: `riturancholabs_db_user`
- [ ] IP address already added (no action needed)
- [ ] Clicked "Choose a connection method"
- [ ] Ready to get connection string

---

## ⚠️ IMPORTANT

- **SAVE THE PASSWORD** - You'll need it for the connection string
- The password is: `WYZNXfvKqCumkN9P`
- Don't lose it!

