import './Navbar.css';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    // Hide navbar on login/signup/forgot/reset pages
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🏥 Patient Tracker
        </Link>
        <ul className="nav-menu">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
          <li><Link to="/patients" className="nav-link">Patient Records</Link></li>
          <li><Link to="/doctors" className="nav-link">Doctor Records</Link></li>
          <li><Link to="/availability" className="nav-link">Doctor Availability</Link></li>
          <li><Link to="/booking" className="nav-link">Slot Booking</Link></li>
          <li><Link to="/blood-groups" className="nav-link">Blood Availability</Link></li>
          <li><Link to="/technologies" className="nav-link">Hospital Technologies</Link></li>
          <li><Link to="/about" className="nav-link">About Hospital</Link></li>
        </ul>
        <div className="navbar-profile">
          <div className="profile-btn-container" onClick={() => setProfileOpen(!profileOpen)}>
            {user.profilePic ? (
              <img src={user.profilePic} alt="profile" className="profile-pic" />
            ) : (
              <div className="profile-pic-placeholder">{user.name?.charAt(0)}</div>
            )}
            {profileOpen && (
              <div className="profile-dropdown">
                <Link to="/profile" className="dropdown-item">My Profile</Link>
                <button onClick={handleLogout} className="dropdown-item logout-btn">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
