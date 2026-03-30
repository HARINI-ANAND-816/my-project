import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/home.css';

const Home = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to Patient Tracker</h1>
          <p>Your trusted healthcare management system</p>
          <button onClick={() => navigate('/booking')} className="cta-button">
            Book an Appointment
          </button>
        </div>
      </div>

      <div className="container">
        <section className="features">
          <h2>Our Services</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Our experienced team of medical professionals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Easy Booking</h3>
              <p>Simple and quick appointment scheduling</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>Modern Facilities</h3>
              <p>State-of-the-art medical equipment and technology</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💊</div>
              <h3>Quality Care</h3>
              <p>Comprehensive healthcare solutions</p>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <h2>Patient Testimonials</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Excellent care and professional staff. Highly recommended!"</p>
              <strong>- John Doe</strong>
            </div>
            <div className="testimonial-card">
              <p>"The booking system is so convenient and easy to use."</p>
              <strong>- Jane Smith</strong>
            </div>
            <div className="testimonial-card">
              <p>"Top-notch medical services with caring professionals."</p>
              <strong>- Mike Johnson</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
