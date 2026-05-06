import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaLaptopCode, FaUniversity, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const categories = [
  { key: 'internship', label: 'Internships', icon: <FaBriefcase />, color: '#8b5cf6' },
  { key: 'hackathon', label: 'Hackathons', icon: <FaLaptopCode />, color: '#06b6d4' },
  { key: 'campus_recruitment', label: 'Campus Recruitment', icon: <FaUniversity />, color: '#10b981' },
  { key: 'scholarship', label: 'Scholarships', icon: <FaGraduationCap />, color: '#f59e0b' },
  { key: 'workshop', label: 'Workshops', icon: <FaChalkboardTeacher />, color: '#ef4444' },
];

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-badge">✦ Student Opportunities Platform</div>
        <h1>Your Campus,<br />Your Future</h1>
        <p>Discover internships, hackathons, scholarships & more — all in one place.</p>
        <div className="hero-actions">
          {user?.role === 'admin' && (
            <button className="btn-primary" style={{ width: 'auto' }} onClick={() => navigate('/admin/create')}>
              ＋ Post Opportunity
            </button>
          )}
        </div>
      </div>

      <h2 className="section-title">Explore Categories</h2>
      <div className="categories-grid">
        {categories.map(cat => (
          <div
            key={cat.key}
            className="category-card"
            style={{ '--card-color': cat.color }}
            onClick={() => navigate(`/category/${cat.key}`)}
          >
            <div className="category-icon">{cat.icon}</div>
            <span className="category-label">{cat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
