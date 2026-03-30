import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import '../styles/profile.css';

const Profile = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [token, navigate]);

  const fetchProfile = async () => {
    try {
      const data = await userService.getProfile(token);
      setProfile(data);
      setFormData(data);
    } catch (err) {
      setError('Failed to load profile');
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await userService.updateProfile(token, formData);
      setProfile(formData);
      setEditing(false);
      alert('Profile updated successfully');
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!profile) return <div className="loading">Profile not found</div>;

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-pic-large">
            {profile.profilePic ? (
              <img src={profile.profilePic} alt="profile" />
            ) : (
              <span>{profile.name?.charAt(0)}</span>
            )}
          </div>
          <div className="profile-header-info">
            <h1>{profile.name}</h1>
            <p>{profile.email}</p>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="profile-content">
          {!editing ? (
            <div className="profile-view">
              <div className="info-row">
                <label>Email:</label>
                <span>{profile.email}</span>
              </div>
              <div className="info-row">
                <label>Phone:</label>
                <span>{profile.phone || 'N/A'}</span>
              </div>
              <div className="info-row">
                <label>Address:</label>
                <span>{profile.address || 'N/A'}</span>
              </div>
              <div className="info-row">
                <label>Gender:</label>
                <span>{profile.gender || 'N/A'}</span>
              </div>
              <div className="info-row">
                <label>Date of Birth:</label>
                <span>{profile.dob ? new Date(profile.dob).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="info-row">
                <label>Blood Group:</label>
                <span>{profile.bloodGroup || 'N/A'}</span>
              </div>
              <div className="profile-actions">
                <button onClick={() => setEditing(true)} className="btn-edit">
                  ✏️ Edit Profile
                </button>
                <button onClick={handleLogout} className="btn-logout">
                  🚪 Logout
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="profile-edit-form">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  placeholder="Phone"
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                  placeholder="Address"
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender || ''} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup || ''} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-save">Save Changes</button>
                <button type="button" onClick={() => setEditing(false)} className="btn-cancel">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
