import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { doctorService } from '../services/api';
import '../styles/list.css';

const DoctorRecords = () => {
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
        <h1>Doctor Records</h1>
        <div className="cards-grid">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="doctor-card">
              <div className="doctor-header">
                <h3>{doctor.name}</h3>
                <span className="specialty">{doctor.specialization}</span>
              </div>
              <div className="doctor-detail">
                <strong>Experience:</strong> {doctor.experience} years
              </div>
              <div className="doctor-detail">
                <strong>Bio:</strong> {doctor.bio}
              </div>
              <div className="doctor-detail">
                <strong>Contact:</strong> {doctor.contact}
              </div>
              <div className="doctor-detail">
                <strong>Cases Handled:</strong> {doctor.casesHandled?.join(', ')}
              </div>
              <div className="doctor-detail">
                <strong>Diseases Treated:</strong> {doctor.diseasesTreated?.join(', ')}
              </div>
              <div className="status">
                {doctor.isAvailable ? (
                  <span className="available">✅ Available</span>
                ) : (
                  <span className="unavailable">❌ Not Available</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorRecords;
