const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const BloodGroup = require('../models/BloodGroup');
const Technology = require('../models/Technology');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Doctor.deleteMany({});
    await BloodGroup.deleteMany({});
    await Technology.deleteMany({});

    // Sample doctors
    const doctors = [
      {
        name: 'Dr. Rajesh Kumar',
        specialization: 'Neurologist',
        experience: 12,
        casesHandled: ['Migraine', 'Stroke', 'Epilepsy'],
        diseasesTreated: ['Parkinson', 'Alzheimer', 'Multiple Sclerosis'],
        availability: {
          'Monday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
          'Tuesday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
          'Wednesday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
          'Thursday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
          'Friday': ['09:00', '10:00', '11:00', '14:00'],
        },
        bio: 'Expert in neurological disorders with 12 years of experience',
        contact: '9876543210',
        isAvailable: true,
      },
      {
        name: 'Dr. Priya Sharma',
        specialization: 'Cardiologist',
        experience: 15,
        casesHandled: ['Heart Attack', 'Arrhythmia', 'Heart Failure'],
        diseasesTreated: ['Hypertension', 'Coronary Artery Disease'],
        availability: {
          'Monday': ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
          'Tuesday': ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
          'Wednesday': ['10:00', '11:00', '13:00', '14:00', '15:00'],
          'Thursday': ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
          'Friday': ['10:00', '11:00', '13:00', '14:00'],
        },
        bio: 'Leading cardiologist specializing in cardiac interventions',
        contact: '9876543211',
        isAvailable: true,
      },
      {
        name: 'Dr. Amit Patel',
        specialization: 'Psychologist',
        experience: 10,
        casesHandled: ['Depression', 'Anxiety', 'PTSD'],
        diseasesTreated: ['Bipolar Disorder', 'Schizophrenia', 'OCD'],
        availability: {
          'Monday': ['11:00', '12:00', '14:00', '15:00', '16:00'],
          'Tuesday': ['11:00', '12:00', '14:00', '15:00', '16:00'],
          'Wednesday': ['11:00', '12:00', '14:00', '15:00'],
          'Thursday': ['11:00', '12:00', '14:00', '15:00', '16:00'],
          'Friday': ['11:00', '12:00', '14:00'],
        },
        bio: 'Clinical psychologist with focus on mental health',
        contact: '9876543212',
        isAvailable: true,
      },
      {
        name: 'Dr. Sneha Gupta',
        specialization: 'Dermatologist',
        experience: 8,
        casesHandled: ['Acne', 'Eczema', 'Psoriasis'],
        diseasesTreated: ['Melanoma', 'Vitiligo', 'Rosacea'],
        availability: {
          'Monday': ['09:30', '10:30', '15:00', '16:00'],
          'Tuesday': ['09:30', '10:30', '15:00', '16:00'],
          'Wednesday': ['09:30', '10:30', '15:00', '16:00'],
          'Thursday': ['09:30', '10:30', '15:00', '16:00'],
          'Friday': ['09:30', '10:30'],
        },
        bio: 'Expert in dermatological treatments and cosmetic procedures',
        contact: '9876543213',
        isAvailable: true,
      },
      {
        name: 'Dr. Vikram Singh',
        specialization: 'ENT Specialist',
        experience: 11,
        casesHandled: ['Sinusitis', 'Hearing Loss', 'Throat Infection'],
        diseasesTreated: ['Otosclerosis', 'Vertigo', 'Sleep Apnea'],
        availability: {
          'Monday': ['08:00', '09:00', '10:00', '13:00', '14:00', '15:00'],
          'Tuesday': ['08:00', '09:00', '10:00', '13:00', '14:00', '15:00'],
          'Wednesday': ['08:00', '09:00', '10:00', '13:00', '14:00'],
          'Thursday': ['08:00', '09:00', '10:00', '13:00', '14:00', '15:00'],
          'Friday': ['08:00', '09:00', '10:00'],
        },
        bio: 'Specialist in ear, nose, and throat disorders',
        contact: '9876543214',
        isAvailable: true,
      },
      {
        name: 'Dr. Ananya Verma',
        specialization: 'Orthopedician',
        experience: 13,
        casesHandled: ['Fractures', 'Arthritis', 'Joint Replacement'],
        diseasesTreated: ['Osteoporosis', 'Tendonitis', 'Ligament Injury'],
        availability: {
          'Monday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          'Tuesday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          'Wednesday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
          'Thursday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          'Friday': ['09:00', '10:00', '11:00'],
        },
        bio: 'Experienced orthopedic surgeon specializing in joint care',
        contact: '9876543215',
        isAvailable: true,
      },
    ];

    const bloodGroups = [
      { type: 'A+', units: 45 },
      { type: 'A-', units: 12 },
      { type: 'B+', units: 38 },
      { type: 'B-', units: 8 },
      { type: 'O+', units: 72 },
      { type: 'O-', units: 25 },
      { type: 'AB+', units: 15 },
      { type: 'AB-', units: 5 },
    ];

    const technologies = [
      { name: 'AI Diagnosis', description: 'Advanced AI-based diagnostic system for accurate disease detection' },
      { name: 'Robotic Surgery', description: 'Minimally invasive robotic surgical systems for precision surgeries' },
      { name: 'Digital X-Ray', description: 'Advanced digital imaging for clear and quick X-ray results' },
      { name: 'Telemedicine', description: 'Remote consultation services for patient convenience' },
      { name: 'Smart ICU Monitoring', description: 'Real-time patient monitoring with automated alerts' },
      { name: 'Biometric Access', description: 'Secure biometric identification system for enhanced security' },
    ];

    await Doctor.insertMany(doctors);
    await BloodGroup.insertMany(bloodGroups);
    await Technology.insertMany(technologies);

    console.log('Seed data inserted successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
