const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

const seedPatients = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get first 3 doctors
    const doctors = await Doctor.find().limit(3);
    if (doctors.length === 0) {
      console.log('No doctors found. Run seed script first.');
      process.exit(1);
    }

    // Today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Clear today's patients
    await Patient.deleteMany({ 
      bookingDate: { 
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    });

    // Sample patients for today
    const patients = [
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '9876543210',
        bloodGroup: 'O+',
        reason: 'Headache and Migraine',
        doctor: doctors[0]._id,
        bookingDate: new Date(today),
        bookingTime: '09:00',
        token: 1,
        status: 'Pending',
      },
      {
        name: 'Priya Singh',
        email: 'priya@example.com',
        phone: '9876543211',
        bloodGroup: 'A+',
        reason: 'Chest Pain Check-up',
        doctor: doctors[1]._id,
        bookingDate: new Date(today),
        bookingTime: '10:00',
        token: 2,
        status: 'Pending',
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '9876543212',
        bloodGroup: 'B+',
        reason: 'Anxiety and Depression Counseling',
        doctor: doctors[2]._id,
        bookingDate: new Date(today),
        bookingTime: '11:00',
        token: 3,
        status: 'Completed',
      },
      {
        name: 'Sneha Gupta',
        email: 'sneha@example.com',
        phone: '9876543213',
        bloodGroup: 'AB+',
        reason: 'Skin Rash and Acne Treatment',
        doctor: doctors[0]._id,
        bookingDate: new Date(today),
        bookingTime: '14:00',
        token: 4,
        status: 'Pending',
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        phone: '9876543214',
        bloodGroup: 'O-',
        reason: 'Hearing Loss Consultation',
        doctor: doctors[1]._id,
        bookingDate: new Date(today),
        bookingTime: '15:00',
        token: 5,
        status: 'Pending',
      },
      {
        name: 'Ananya Verma',
        email: 'ananya@example.com',
        phone: '9876543215',
        bloodGroup: 'A-',
        reason: 'Knee Pain and Arthritis Check',
        doctor: doctors[2]._id,
        bookingDate: new Date(today),
        bookingTime: '16:00',
        token: 6,
        status: 'Completed',
      },
    ];

    await Patient.insertMany(patients);
    console.log(`${patients.length} patient records inserted for today`);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding patients:', err);
    process.exit(1);
  }
};

seedPatients();
