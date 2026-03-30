import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/about.css';

const About = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  return (
    <div className="page">
      <div className="container">
        <div className="about-container">
          <h1>About Our Hospital</h1>
          
          <section className="about-section">
            <h2>🏥 Hospital Name</h2>
            <p><strong>Advanced Healthcare Medical Center</strong></p>
          </section>

          <section className="about-section">
            <h2>📍 Location</h2>
            <p>123 Medical Boulevard, Healthcare City, HC 12345</p>
            <p>State-of-the-art facility in the heart of the city</p>
          </section>

          <section className="about-section">
            <h2>📞 Contact Information</h2>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Email:</strong> info@advancedhealth.com</p>
            <p><strong>Emergency:</strong> +1 (555) 999-8888</p>
          </section>

          <section className="about-section">
            <h2>🎯 Mission</h2>
            <p>
              To provide exceptional, compassionate healthcare services using the latest medical technology 
              and evidence-based practices. We are committed to improving the health and well-being of our 
              patients and communities we serve.
            </p>
          </section>

          <section className="about-section">
            <h2>🌟 Vision</h2>
            <p>
              To be a leading healthcare institution recognized for clinical excellence, innovation, 
              and patient-centered care. We envision a healthier community where everyone has access 
              to quality medical services.
            </p>
          </section>

          <section className="about-section">
            <h2>💼 Services</h2>
            <ul className="services-list">
              <li>✓ Emergency & Trauma Care</li>
              <li>✓ Cardiology</li>
              <li>✓ Neurology</li>
              <li>✓ Orthopedics</li>
              <li>✓ General Surgery</li>
              <li>✓ Pediatrics</li>
              <li>✓ Psychiatry & Mental Health</li>
              <li>✓ Dermatology</li>
              <li>✓ ENT Services</li>
              <li>✓ Diagnostic Services</li>
              <li>✓ Telemedicine</li>
              <li>✓ Rehabilitation</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🗺️ Location Map</h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841471305563!2d-74.00601592346899!3d40.71282567138067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ0LjIiTiA3NMKwMDAnMTUuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </section>

          <section className="about-section">
            <h2>🏆 Achievements</h2>
            <ul className="achievements-list">
              <li>🥇 Certified by Joint Commission</li>
              <li>🥇 ISO 15189 Accredited Laboratory</li>
              <li>🥇 Best Hospital Award 2023</li>
              <li>🥇 Patient Safety Excellence</li>
              <li>🥇 Healthcare Innovation Leader</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
