# ✅ MongoDB Atlas Setup Complete!

## Connection String Updated

Your MongoDB connection string has been added to `server/.env`:

```
MONGODB_URI=mongodb+srv://riturancholabs_db_user:WYZNXfvKqCumkN9P@viticare.pcwvfyl.mongodb.net/viticare?retryWrites=true&w=majority
```

**Key Details:**
- ✅ Username: `riturancholabs_db_user`
- ✅ Password: `WYZNXfvKqCumkN9P`
- ✅ Database: `viticare` (added to connection string)
- ✅ Cluster: `viticare.pcwvfyl.mongodb.net`

---

## Next Steps: Test Connection

### Step 1: Start Backend Server

Open a terminal and run:

```powershell
cd server
npm run dev
```

**Look for this message:**
```
MongoDB Connected: viticare.pcwvfyl.mongodb.net
```

If you see this, **MongoDB is connected!** ✅

---

### Step 2: Create Initial Users

Once connected, in a **new terminal**, run:

```powershell
cd server
npm run create-users
```

This creates:
- Admin user (email: admin@viticare.com, password: admin123)
- Mentor user (email: mentor@viticare.com, password: mentor123)

---

### Step 3: Create Test Slots

In the same terminal, run:

```powershell
npm run create-slots
```

This creates test session slots for booking.

---

### Step 4: Test the Application

1. **Start Frontend** (if not running):
   ```powershell
   cd client
   npm run dev
   ```

2. **Test Registration:**
   - Go to: http://localhost:5173/register
   - Create a new user account

3. **Test Login:**
   - Go to: http://localhost:5173/login
   - Login with your new account

4. **Test Booking:**
   - Go to: http://localhost:5173/book
   - Select a date and slot
   - Complete booking (demo payment mode)

---

## Troubleshooting

### If MongoDB Connection Fails:

1. **Check .env file:**
   - Make sure `MONGODB_URI` is correct
   - Password should be: `WYZNXfvKqCumkN9P`
   - Database name `/viticare` should be before `?`

2. **Check Network Access:**
   - Go to MongoDB Atlas → Network Access
   - Make sure your IP (223.235.60.89) is allowed
   - Or allow from anywhere (0.0.0.0/0)

3. **Check Database User:**
   - Go to MongoDB Atlas → Database Access
   - Make sure `riturancholabs_db_user` exists
   - Password: `WYZNXfvKqCumkN9P`

---

## Your Credentials (Save These!)

- **MongoDB Username**: `riturancholabs_db_user`
- **MongoDB Password**: `WYZNXfvKqCumkN9P`
- **Connection String**: Already in `server/.env`

---

## Success Checklist

- [x] MongoDB Atlas cluster created
- [x] Database user created
- [x] Network access configured
- [x] Connection string obtained
- [x] Connection string added to .env
- [ ] Backend server started
- [ ] MongoDB connection verified
- [ ] Initial users created
- [ ] Test slots created
- [ ] Registration tested
- [ ] Login tested
- [ ] Booking tested

---

## You're Almost There! 🎉

Just start the backend server and verify the connection!

