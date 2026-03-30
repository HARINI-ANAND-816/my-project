# Quick Start Guide - Patient Tracker

## ⚡ Get Running in 5 Minutes

### Step 1: Backend Setup (Terminal 1)
```bash
cd backend
npm install
npm run seed
npm run dev
```
✅ Backend ready at http://localhost:5000

### Step 2: Frontend Setup (Terminal 2)
```bash
cd frontend
npm install
npm start
```
✅ Frontend ready at http://localhost:3000

### Step 3: Login
Navigate to http://localhost:3000 and:
- Go to **Signup** to create a new account
- Fill in all details (name, email, phone, etc.)
- Verify email (check console for verification link)
- Login with your credentials

## 🎯 Test the System

### Book an Appointment
1. Login to the system
2. Click "Slot Booking" in navbar
3. Select a doctor, date, and time
4. Submit booking
5. Check your email for confirmation

### View Patient Records
1. Go to "Patient Records" 
2. Filter by "Today's Patients" to see recent bookings
3. View all details including token numbers

### Check Doctor Availability
1. Go to "Doctor Availability"
2. See all doctors with their available slots
3. Click on "Doctor Records" for detailed info

### Explore Hospital Info
1. "Blood Availability" - Check blood stock
2. "Hospital Technologies" - View modern facilities
3. "About Hospital" - Hospital details and map

## 🔧 Configuration

### MongoDB
By default uses `mongodb://localhost:27017/patient-tracker`

For MongoDB Atlas:
```bash
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/patient-tracker
```

### Email Service
Update backend/.env with your email:
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## 📚 Sample Data Included

- 6 Doctors with specializations
- 8 Blood group types with units
- 6 Hospital technologies
- Full doctor availability schedules

## 🚨 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB not connecting | Start MongoDB service `mongod` |
| Port 5000 in use | `lsof -ti:5000 \| xargs kill -9` |
| Email not sending | Verify Gmail app password, not regular password |
| Blank page on login | Check browser console for errors, verify API URL |

## 📱 Features to Try

✅ **Authentication**
- Sign up with verification
- Login/Logout
- Password reset
- Profile management

✅ **Appointments**
- Book slots with doctors
- View booking history
- Get email confirmations
- Track appointment tokens

✅ **Information**
- View doctor profiles
- Check availability
- Blood bank info
- Hospital services

✅ **Dashboard**
- View statistics
- Today's appointments
- Doctor availability
- Booking status

## 🎓 Learn More

See full README.md for:
- Complete API documentation
- Database schema details
- Deployment instructions
- Troubleshooting guide

---

**Everything is ready! Start building! 🚀**
