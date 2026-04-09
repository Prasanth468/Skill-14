import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './Navbar';

function Home() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username') || localStorage.getItem('username');

  useEffect(() => {
    if (!username) {
      navigate('/login', { replace: true });
    }
  }, [username, navigate]);

  if (!username) return null;

  return (
    <div className="page">
      <Navbar />

      <div className="main-content">
        {/* Hero */}
        <div className="home-hero">
          <p className="home-greeting">👋 Hello there</p>
          <h1 className="home-title">
            Welcome back, <span>{username}</span>!
          </h1>
          <p className="home-desc">
            You're securely logged in. Explore your profile, manage your account,
            or just hang out on your personalised dashboard.
          </p>
          <Link to="/profile">
            <button id="view-profile-btn" className="btn btn-primary" style={{ width: 'auto', padding: '13px 32px' }}>
              View My Profile →
            </button>
          </Link>
        </div>

        {/* Info Cards */}
        <div className="home-cards">
          <div className="info-card">
            <div className="info-card-icon">🛡️</div>
            <div className="info-card-title">Session Active</div>
            <div className="info-card-desc">
              Your session is stored securely in sessionStorage and is automatically cleared when you close the browser.
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon">👤</div>
            <div className="info-card-title">Your Profile</div>
            <div className="info-card-desc">
              View your full account details including username, email and user ID on the Profile page.
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon">🔒</div>
            <div className="info-card-title">Protected Route</div>
            <div className="info-card-desc">
              This page is only accessible to authenticated users. Unauthenticated visits are redirected to Login.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
