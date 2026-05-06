import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaLaptopCode, FaUniversity, FaGraduationCap, FaChalkboardTeacher, FaBookmark } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const categoryIcon = {
  internship: <FaBriefcase />, hackathon: <FaLaptopCode />,
  campus_recruitment: <FaUniversity />, scholarship: <FaGraduationCap />, workshop: <FaChalkboardTeacher />,
};

const categoryColor = {
  internship: '#8b5cf6', hackathon: '#06b6d4',
  campus_recruitment: '#10b981', scholarship: '#f59e0b', workshop: '#ef4444',
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return navigate('/login');
    API.get('/opportunities/user/bookmarked')
      .then(res => setBookmarks(res.data))
      .catch(() => setError('Failed to load bookmarks. Please try again.'))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const daysLeft = (deadline) => {
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? `${diff}d left` : 'Expired';
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <FaBookmark className="dashboard-header-icon" />
        <div>
          <h1>My Bookmarks</h1>
          <p>Welcome, {user?.name} — {bookmarks.length} saved opportunities</p>
        </div>
      </div>

      {error ? (
        <div className="error-msg">{error}</div>
      ) : loading ? (
        <div className="loading">Loading...</div>
      ) : bookmarks.length === 0 ? (
        <div className="empty-state">
          No bookmarks yet. Browse opportunities and click 🔖 to save them here.
          <br /><br />
          <button className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.5rem' }} onClick={() => navigate('/')}>
            Browse Opportunities
          </button>
        </div>
      ) : (
        <div className="opportunities-list">
          {bookmarks.map(opp => (
            <div key={opp._id} className="opp-card" onClick={() => navigate(`/opportunity/${opp._id}`)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: categoryColor[opp.category], fontSize: '1.4rem' }}>
                  {categoryIcon[opp.category]}
                </span>
                <div>
                  <h3>{opp.title}</h3>
                  <p className="opp-by">by {opp.conductedBy}</p>
                </div>
              </div>
              <div className="opp-card-right">
                <span className={`mode-badge ${opp.mode}`}>{opp.mode}</span>
                <span className="deadline-badge">{daysLeft(opp.deadline)}</span>
                <span className="view-arrow">→</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
