import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { bloodGroupService } from '../services/api';
import '../styles/list.css';

const BloodAvailability = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [bloodGroups, setBloodGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchBloodGroups();
  }, [token, navigate]);

  const fetchBloodGroups = async () => {
    try {
      const data = await bloodGroupService.getAll();
      setBloodGroups(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="page">
      <div className="container">
        <h1>Blood Group Availability</h1>
        <div className="blood-grid">
          {bloodGroups.map((bg) => (
            <div key={bg._id} className="blood-card">
              <div className="blood-type">{bg.type}</div>
              <div className="blood-units">
                <strong>{bg.units}</strong> units available
              </div>
              <div className="blood-status">
                {bg.units > 50 ? (
                  <span className="high">📈 High Stock</span>
                ) : bg.units > 20 ? (
                  <span className="medium">⚠️ Medium Stock</span>
                ) : (
                  <span className="low">📉 Low Stock</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BloodAvailability;
