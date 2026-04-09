import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

function Profile() {
  const navigate = useNavigate();
  const userId   = sessionStorage.getItem('userId')   || localStorage.getItem('userId');
  const username = sessionStorage.getItem('username') || localStorage.getItem('username');

  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!userId) {
      navigate('/login', { replace: true });
      return;
    }

    axios
      .get(`http://localhost:8080/api/auth/profile/${userId}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load profile. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [userId, navigate]);

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    navigate('/login');
  };

  if (!userId) return null;

  // Loading state
  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <div className="main-content">
          <div className="loading-wrap">
            <div className="spinner"></div>
            <p>Loading your profile…</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="page">
        <Navbar />
        <div className="main-content">
          <div className="alert alert-error">⚠️ {error}</div>
        </div>
      </div>
    );
  }

  // Avatar initials
  const initials = (user?.username || username || '?')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="page">
      <Navbar />

      <div className="main-content">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-meta">
            <h2>{user?.username}</h2>
            <p>{user?.email}</p>
            <span className="profile-badge">✓ Verified Account</span>
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <h3>Account Information</h3>

          <div className="detail-row">
            <div className="detail-icon">🆔</div>
            <div>
              <div className="detail-label">User ID</div>
              <div className="detail-value">{user?.id}</div>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">👤</div>
            <div>
              <div className="detail-label">Username</div>
              <div className="detail-value">{user?.username}</div>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">📧</div>
            <div>
              <div className="detail-label">Email Address</div>
              <div className="detail-value">{user?.email}</div>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">🛡️</div>
            <div>
              <div className="detail-label">Account Status</div>
              <div className="detail-value" style={{ color: 'var(--success)' }}>Active</div>
            </div>
          </div>

          <div style={{ marginTop: '28px' }}>
            <button id="logout-btn" className="btn btn-danger" onClick={handleLogout}>
              ⏻ Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
