import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadStats();
  }, [token, navigate]);

  const loadStats = async () => {
    try {
      // Mock stats - in real app, fetch from backend
      setStats({
        todayAppointments: 12,
        doctorsAvailable: 6,
        completedBookings: 45,
        pendingBookings: 8,
      });
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1>Welcome, {user?.name}!</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <div className="stat-number">{stats.todayAppointments}</div>
              <div className="stat-label">Today's Appointments</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👨‍⚕️</div>
            <div className="stat-content">
              <div className="stat-number">{stats.doctorsAvailable}</div>
              <div className="stat-label">Doctors Available</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-number">{stats.completedBookings}</div>
              <div className="stat-label">Completed Bookings</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <div className="stat-number">{stats.pendingBookings}</div>
              <div className="stat-label">Pending Bookings</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
