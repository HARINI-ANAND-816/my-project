# 🚀 Installation & Setup Instructions

## Prerequisites

Before you start, ensure you have installed:
- **Node.js** (v14+) - Download from https://nodejs.org/
- **MongoDB** - Download from https://www.mongodb.com/try/download/community
- **npm** or **yarn** - Comes with Node.js

Verify installation:
```bash
node --version
npm --version
mongod --version
```

---

## Step-by-Step Installation

### Step 1: Navigate to Project Root
```bash
cd c:\Users\harin\OneDrive\Desktop\Ash
```

---

### Step 2: Backend Setup

#### 2.1 Install Backend Dependencies
```bash
cd backend
npm install
```

Expected packages to install:
- express
- mongoose
- jsonwebtoken
- bcryptjs
- nodemailer
- cors
- dotenv
- nodemon (dev)

#### 2.2 Create Environment File
Copy `.env.example` to `.env`:
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

#### 2.3 Configure .env File
Open `backend/.env` and update:

```env
# MongoDB connection
MONGO_URI=mongodb://localhost:27017/patient-tracker

# JWT secret (generate random string)
JWT_SECRET=your_random_jwt_secret_key_12345

# Server port
PORT=5000
NODE_ENV=development

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password

EMAIL_FROM=Patient Tracker <noreply@patienttracker.com>
CLIENT_URL=http://localhost:3000
```

**Gmail Setup:**
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Copy the generated app password
4. Paste as `EMAIL_PASS` in .env

#### 2.4 Verify MongoDB is Running
```bash
# Windows - MongoDB should run as service
# Check if running: get-service MongoDB

# Mac/Linux
brew services list | grep mongodb

# Or manually start MongoDB:
mongod
```

#### 2.5 Seed Sample Data
```bash
npm run seed
```

This will create:
- 6 doctors with schedules
- 8 blood groups with units
- 6 hospital technologies

#### 2.6 Start Backend Server
```bash
npm run dev
```

You should see:
```
MongoDB Connected: localhost
Server running on port 5000
```

✅ **Backend is ready!** Keep this terminal open.

---

### Step 3: Frontend Setup

#### 3.1 Open New Terminal & Navigate to Frontend
```bash
cd ../frontend
```

#### 3.2 Install Frontend Dependencies
```bash
npm install
```

Expected packages:
- react
- react-dom
- react-router-dom

#### 3.3 Verify .env File
Check `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### 3.4 Start Frontend Server
```bash
npm start
```

The app will automatically open at http://localhost:3000

✅ **Frontend is running!**

---

## 🧪 Testing the Application

### Test 1: User Signup
1. Click "Sign Up" on login page
2. Fill in all fields:
   - Full Name
   - Email
   - Phone
   - Address
   - DOB
   - Blood Group
   - Gender
   - Password
3. Click "Sign Up"
4. Check console/email for verification

### Test 2: User Login
1. Click "Login"
2. Enter email and password
3. Click "Login"
4. Should redirect to dashboard

### Test 3: Profile Management
1. Click profile picture (top-right)
2. View "My Profile"
3. Click "Edit Profile"
4. Update information
5. Save changes

### Test 4: Book Appointment
1. Go to "Slot Booking" in navbar
2. Select doctor
3. Select date
4. Select time slot
5. Click "Book Appointment"
6. Check email for confirmation

### Test 5: View Records
1. Go to "Patient Records"
2. Filter by "All Patients" or "Today's Patients"
3. View booking table

### Test 6: Check Availability
1. Go to "Doctor Availability"
2. See doctors with available time slots

### Test 7: Blood Group Info
1. Go to "Blood Availability"
2. See all blood types and units

### Test 8: Hospital Info
1. Go to "About Hospital"
2. View hospital details
3. See embedded map

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Failed
**Error:** `MongooseError: Cannot connect to MongoDB`

**Solutions:**
1. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   ```
2. Check MONGO_URI is correct
3. Ensure MongoDB is running on port 27017

### Issue: Port Already in Use
**Error:** `listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue: Email Not Sending
**Error:** `500 Error when booking appointment`

**Solutions:**
1. Verify Gmail app password (not regular password)
2. Enable 2-Factor authentication on Gmail
3. Check EMAIL_USER and EMAIL_PASS in .env
4. Use correct SMTP settings

### Issue: Frontend Cannot Connect to Backend
**Error:** `Network error` or `Cannot GET /api/...`

**Solutions:**
1. Ensure backend running on :5000
2. Check REACT_APP_API_URL in frontend/.env
3. Check CORS enabled in backend
4. Clear browser cache and reload

### Issue: Blank Page on Frontend
**Error:** Blank white page appears

**Solutions:**
1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab
4. Restart frontend: `npm start`
5. Clear node_modules: `rm -rf node_modules && npm install`

### Issue: Seed Data Not Created
**Error:** No doctors appear in database

**Solutions:**
```bash
# Ensure MongoDB is running
mongod

# Then run seed script
npm run seed

# Verify data in MongoDB:
mongo

# After connecting to MongoDB:
use patient-tracker
db.doctors.find().pretty()
```

---

## 📁 File Locations Reference

| Component | Path |
|-----------|------|
| Backend Server | `backend/server.js` |
| Frontend App | `frontend/src/App.js` |
| Backend Config | `backend/.env` |
| Frontend Config | `frontend/.env` |
| Seed Script | `backend/scripts/seedData.js` |
| Models | `backend/models/` |
| Routes | `backend/routes/` |
| Pages | `frontend/src/pages/` |

---

## 🎯 Quick Commands Reference

```bash
# Backend Development
cd backend
npm install           # Install dependencies
npm run seed          # Seed sample data
npm run dev           # Start with nodemon
npm start             # Start production

# Frontend Development
cd frontend
npm install           # Install dependencies
npm start             # Start dev server
npm run build         # Build for production
npm test              # Run tests

# Common Tasks
npm run seed          # Add 6 doctors + blood groups
npm cache clean --force  # Clear npm cache
rm -rf node_modules   # Delete dependencies
```

---

## ✅ Success Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed
- [ ] Backend .env file configured
- [ ] Sample data seeded to MongoDB
- [ ] Backend server running on :5000
- [ ] Frontend dependencies installed
- [ ] Frontend running on :3000
- [ ] Can access http://localhost:3000
- [ ] Can signup/login successfully
- [ ] Can book appointment
- [ ] Receive email confirmations

---

## 🚀 Next Steps

1. **Create Test Account** - Sign up with email/password
2. **Explore Features** - Test all pages and functionality
3. **Check Email** - Verify reset password emails work
4. **Book Appointment** - Test full booking flow
5. **Review Code** - Understand structure and implementation
6. **Customize** - Add your hospital details
7. **Deploy** - Follow deployment guide in README.md

---

## 📞 Support

If you encounter issues:
1. Check error messages in terminal
2. Check browser console (F12)
3. Verify all .env variables
4. Ensure all services running (MongoDB, backend, frontend)
5. Check internet connection for email service

---

**You're all set! Happy coding! 🎉**
