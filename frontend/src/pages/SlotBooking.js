import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { bookingService, doctorService } from '../services/api';
import '../styles/list.css';

const SlotBooking = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [phone, setPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchDoctors();
  }, [token, navigate]);

  const fetchDoctors = async () => {
    try {
      const data = await doctorService.getAllDoctors();
      setDoctors(data);
    } catch (err) {
      console.error(err);
    }
  };

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      setError('Please select doctor, date, and time');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const response = await bookingService.createBooking(token, {
        doctor: selectedDoctor,
        date: new Date(selectedDate),
        time: selectedTime,
        reason,
        phone,
        bloodGroup,
      });
      if (response._id) {
        setSuccess(`Booking confirmed! Token: ${response.token}`);
        setSelectedDoctor('');
        setSelectedDate('');
        setSelectedTime('');
        // after booking navigate to patient records and view today only
        setTimeout(() => navigate('/patients?filter=today'), 1500);
      } else {
        setError(response.message || 'Booking failed');
      }
    } catch (err) {
      setError(err.message || 'Error creating booking');
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Slot Booking</h1>
        <div className="booking-container">
          <h2>Book Your Appointment</h2>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label>Select Doctor *</label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                required
              >
                <option value="">Choose a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    Dr. {doc.name} - {doc.specialization}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Select Date *</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="form-group">
              <label>Select Time *</label>
              <div className="time-slots">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                required
              />
            </div>
            <div className="form-group">
              <label>Blood Group</label>
              <input
                type="text"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                placeholder="e.g. A+, O-, B+"
              />
            </div>
            <div className="form-group">
              <label>Reason / Disease</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe your symptoms or reason"
                rows={3}
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Booking...' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SlotBooking;
