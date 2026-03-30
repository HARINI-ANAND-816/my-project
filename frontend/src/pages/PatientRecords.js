import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { patientService } from '../services/api';
import '../styles/list.css';

const PatientRecords = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const query = new URLSearchParams(window.location.search);
  const defaultFilter = query.get('filter') || 'all';
  const [filter, setFilter] = useState(defaultFilter);
  const [loading, setLoading] = useState(true);

  const changeFilter = (newFilter) => {
    setFilter(newFilter);
    navigate(`/patients?filter=${newFilter}`);
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchPatients();
  }, [token, navigate]);

  const fetchPatients = async () => {
    try {
      let data;
      if (filter === 'today') {
        data = await patientService.getTodayPatients();
      } else {
        data = await patientService.getAllPatients();
      }
      setPatients(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPatients();
  }, [filter]);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="page">
      <div className="container">
        <h1>Patient Records</h1>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => changeFilter('all')}
          >
            All Patients
          </button>
          <button
            className={`filter-btn ${filter === 'today' ? 'active' : ''}`}
            onClick={() => changeFilter('today')}
          >
            Today's Patients
          </button>
        </div>
        <div className="table-responsive">
          <table className="records-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Blood Group</th>
                <th>Disease/Reason</th>
                <th>Doctor Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Token</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p._id}>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.phone}</td>
                  <td>{p.bloodGroup}</td>
                  <td>{p.reason}</td>
                  <td>{p.doctor?.name || 'N/A'}</td>
                  <td>{new Date(p.bookingDate).toLocaleDateString()}</td>
                  <td>{p.bookingTime}</td>
                  <td className="token"><strong>{p.token}</strong></td>
                  <td>
                    <span className={`status ${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PatientRecords;
