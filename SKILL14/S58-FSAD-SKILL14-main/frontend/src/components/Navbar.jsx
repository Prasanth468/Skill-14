import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/home" className="navbar-brand">
        <div className="navbar-brand-icon">🔐</div>
        <span className="navbar-brand-name">AuthApp</span>
      </Link>

      <div className="navbar-links">
        <Link
          to="/home"
          className={`navbar-link${location.pathname === '/home' ? ' active' : ''}`}
        >
          🏠 Home
        </Link>
        <Link
          to="/profile"
          className={`navbar-link${location.pathname === '/profile' ? ' active' : ''}`}
        >
          👤 Profile
        </Link>
        <button className="navbar-logout" onClick={handleLogout}>
          ⏻ Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
