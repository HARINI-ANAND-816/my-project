import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { doctorService } from '../services/api';
import '../styles/list.css';

const DoctorAvailability = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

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
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="page">
      <div className="container">
        <h1>Doctor Availability</h1>
        <div className="availability-grid">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="availability-card">
              <h3>{doctor.name}</h3>
              <p className="specialty">{doctor.specialization}</p>
              <div className="status">
                {doctor.isAvailable ? (
                  <span className="available">✅ Available</span>
                ) : (
                  <span className="unavailable">❌ Not Available</span>
                )}
              </div>
              <div className="availability-times">
                <h4>Available Slots:</h4>
                {doctor.availability && Object.entries(doctor.availability).map(([day, times]) => (
                  <div key={day} className="day-slots">
                    <strong>{day}:</strong>
                    <div className="slots">{times?.join(', ') || 'No slots'}</div>
                  </div>
                ))}
              </div>
              <div className="patient-load">
                <strong>Patient Load:</strong> Low
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorAvailability;
