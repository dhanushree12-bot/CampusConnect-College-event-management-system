import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        🎓 Campus<span>Connect</span>
      </Link>
      <div className="nav-links">
        {user ? (
          <>
            <span className="nav-user">👤 {user.name}</span>
            {user.role === 'student' && (
              <Link to="/dashboard" className="nav-link">🔖 Bookmarks</Link>
            )}
            {user.role === 'admin' && (
              <Link to="/admin/create" className="nav-link">＋ Post</Link>
            )}
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link btn-nav-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
