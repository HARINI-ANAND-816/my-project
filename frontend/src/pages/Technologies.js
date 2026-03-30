import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { technologyService } from '../services/api';
import '../styles/list.css';

const Technologies = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTechnologies();
  }, [token, navigate]);

  const fetchTechnologies = async () => {
    try {
      const data = await technologyService.getAll();
      setTechnologies(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading...</div>;

  const techIcons = {
    'AI Diagnosis': '🤖',
    'Robotic Surgery': '🦾',
    'Digital X-Ray': '📷',
    'Telemedicine': '📱',
    'Smart ICU Monitoring': '📊',
    'Biometric Access': '🔐',
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Hospital Technologies</h1>
        <div className="tech-grid">
          {technologies.map((tech) => (
            <div key={tech._id} className="tech-card">
              <div className="tech-icon">{techIcons[tech.name] || '⚙️'}</div>
              <h3>{tech.name}</h3>
              <p>{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Technologies;
