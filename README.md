# Patient Tracker - Hospital Management System

A complete, production-quality MERN stack application for managing patient appointments, doctor records, and hospital services.

## 🎯 Features

### Authentication & Security
- JWT-based authentication
- User signup with email verification
- Login with password show/hide toggle
- Forgot password with email reset link
- Password reset functionality
- Profile image support

### Patient Management
- User profiles with personal health information
- Blood group tracking
- Medical history storage
- Edit profile functionality
- Password change option

### Doctor Management
- 6 pre-loaded doctors (Neurologist, Cardiologist, Psychologist, Dermatologist, ENT, Orthopedician)
- Doctor availability schedules
- Specialization tracking
- Experience levels
- Cases handled and diseases treated

### Slot Booking System
- Easy appointment booking interface
- Doctor, date, and time selection
- Automatic token number generation
- Conflict detection (prevent double booking)
- Email confirmation with booking details
- Real-time slot availability display

### Patient Records Management
- View all patient records
- Filter today's patients
- Search by doctor, date, or patient name
- Status tracking (Pending/Completed)
- Token number management

### Hospital Services
- Blood group availability tracking (All 8 blood types)
- Hospital technologies showcase
- Doctor availability information
- Hospital information and contact details
- Embedded location map

### Dashboard
- Quick statistics overview
- Today's appointments count
- Available doctors count
- Completed vs Pending bookings

### User Interface
- Professional, responsive design
- Mobile-friendly layout
- Intuitive navigation
- Modern color scheme
- Accessible forms and inputs

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Nodemailer** - Email sending
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS3** - Styling
- **Fetch API** - HTTP requests

## 📁 Project Structure

```
Ash/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   ├── Patient.js
│   │   ├── Booking.js
│   │   ├── BloodGroup.js
│   │   └── Technology.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── doctorController.js
│   │   ├── patientController.js
│   │   ├── bookingController.js
│   │   └── technologyController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── doctors.js
│   │   ├── patients.js
│   │   ├── bookings.js
│   │   ├── bloodGroups.js
│   │   └── technologies.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── utils/
│   │   └── sendEmail.js
│   ├── scripts/
│   │   └── seedData.js           # Sample data seeding
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── ForgotPassword.js
    │   │   ├── ResetPassword.js
    │   │   ├── Home.js
    │   │   ├── Dashboard.js
    │   │   ├── Profile.js
    │   │   ├── DoctorRecords.js
    │   │   ├── PatientRecords.js
    │   │   ├── DoctorAvailability.js
    │   │   ├── SlotBooking.js
    │   │   ├── BloodAvailability.js
    │   │   ├── Technologies.js
    │   │   └── About.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   └── api.js
    │   ├── styles/
    │   │   ├── auth.css
    │   │   ├── dashboard.css
    │   │   ├── profile.css
    │   │   ├── list.css
    │   │   ├── home.css
    │   │   └── about.css
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── public/
    │   └── index.html
    ├── package.json
    ├── .env
    └── .gitignore
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or Atlas URI)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from `.env.example`):
   ```bash
   MONGO_URI=mongodb://localhost:27017/patient-tracker
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   NODE_ENV=development
   
   # Email configuration (Gmail)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=Patient Tracker <noreply@patienttracker.com>
   
   CLIENT_URL=http://localhost:3000
   ```

4. **Seed sample data:**
   ```bash
   npm run seed
   ```
   This will populate the database with 6 doctors, blood groups, and technologies.

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd ../frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Frontend runs on `http://localhost:3000`

## 📧 Email Configuration

### Using Gmail (Recommended)

1. Enable 2-factor authentication on your Gmail account
2. Generate an app password: https://myaccount.google.com/apppasswords
3. Use the generated password in `.env` as `EMAIL_PASS`

### Using Other Email Providers

Update `EMAIL_HOST` in `.env` with your provider's SMTP server:
- Outlook: `smtp-mail.outlook.com`
- Yahoo: `smtp.mail.yahoo.com`
- SendGrid: `smtp.sendgrid.net`

## 🔐 Important Security Features

### Navigation Rules
- Profile image and logout button only appear AFTER login
- Hidden on: Login, Signup, Forgot Password, Reset Password pages
- Visible after successful authentication

### Authentication Guard
- Protected routes redirect to login if not authenticated
- JWT tokens stored in localStorage
- Token sent with all protected API requests

### Database Security
- Passwords hashed with bcryptjs
- JWT for stateless authentication
- Password reset tokens expire after 1 hour
- Email verification before account activation

## 📋 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Users
- `GET /api/users/profile` - Get current user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `PUT /api/users/change-password` - Change password (Protected)

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID

### Patients
- `POST /api/patients` - Add new patient
- `GET /api/patients` - Get all patients
- `GET /api/patients/today` - Get today's patients
- `GET /api/patients/search` - Search patients
- `GET /api/patients/stats` - Get patient statistics

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/today` - Get today's bookings
- `GET /api/bookings/stats` - Get booking statistics

### Blood Groups
- `GET /api/blood-groups` - Get all blood groups

### Technologies
- `GET /api/technologies` - Get all technologies

## 👥 Sample Users

After seeding, login with:
- Create your own account via signup

## 👨‍⚕️ Sample Doctors

The database includes 6 doctors:
1. **Dr. Rajesh Kumar** - Neurologist (12 years experience)
2. **Dr. Priya Sharma** - Cardiologist (15 years experience)
3. **Dr. Amit Patel** - Psychologist (10 years experience)
4. **Dr. Sneha Gupta** - Dermatologist (8 years experience)
5. **Dr. Vikram Singh** - ENT Specialist (11 years experience)
6. **Dr. Ananya Verma** - Orthopedician (13 years experience)

## 🔍 Key Functionalities

### Slot Booking Conflict Detection
- System checks if a slot is already booked
- Prevents double booking for same doctor, date, time
- Auto-generates unique token number

### Email Notifications
- Signup verification email
- Password reset email with reset link
- Booking confirmation with appointment details

### Dashboard Statistics
- Today's total appointments
- Available doctors count
- Completed vs pending bookings
- Real-time stats from database

### Patient Search
- Search by doctor name
- Filter by booking date
- Search by patient name (case-insensitive)

## 🎨 UI/UX Design

### Color Scheme
- Primary: `#003366` (Dark Blue)
- Secondary: `#667eea` (Medium Blue)
- Accent: `#764ba2` (Purple)
- Success: `#2e7d32` (Green)
- Error: `#c62828` (Red)

### Responsive Design
- Mobile: < 600px
- Tablet: 600px - 768px
- Desktop: > 768px
- All pages fully responsive

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGO_URI in .env
- For Atlas, whitelist your IP

### Email Not Sending
- Verify Gmail app password
- Enable 2FA on Gmail
- Check EMAIL_USER and EMAIL_PASS
- Check spam folder

### Frontend Can't Connect to Backend
- Ensure backend running on :5000
- Check REACT_APP_API_URL in .env
- Check CORS settings

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## 📦 Production Deployment

### Backend (Heroku/Railway)
1. Create `.env` with production values
2. Deploy to hosting platform
3. Set environment variables
4. Run migrations/seeds

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy `build/` folder
3. Set `REACT_APP_API_URL` to production backend URL

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Happy Coding! 🚀**
