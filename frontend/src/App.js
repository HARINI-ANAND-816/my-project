import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Profile from './pages/Profile';
import DoctorRecords from './pages/DoctorRecords';
import PatientRecords from './pages/PatientRecords';
import DoctorAvailability from './pages/DoctorAvailability';
import SlotBooking from './pages/SlotBooking';
import BloodAvailability from './pages/BloodAvailability';
import Technologies from './pages/Technologies';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/doctors" element={<DoctorRecords />} />
          <Route path="/patients" element={<PatientRecords />} />
          <Route path="/availability" element={<DoctorAvailability />} />
          <Route path="/booking" element={<SlotBooking />} />
          <Route path="/blood-groups" element={<BloodAvailability />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
