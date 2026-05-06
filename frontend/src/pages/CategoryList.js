import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaBriefcase, FaLaptopCode, FaUniversity, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa';
import API from '../api/axios';

const categoryMeta = {
  internship: { label: 'Internships', icon: <FaBriefcase />, color: '#8b5cf6' },
  hackathon: { label: 'Hackathons', icon: <FaLaptopCode />, color: '#06b6d4' },
  campus_recruitment: { label: 'Campus Recruitment', icon: <FaUniversity />, color: '#10b981' },
  scholarship: { label: 'Scholarships', icon: <FaGraduationCap />, color: '#f59e0b' },
  workshop: { label: 'Workshops', icon: <FaChalkboardTeacher />, color: '#ef4444' },
};

export default function CategoryList() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const meta = categoryMeta[category] || {};

  useEffect(() => {
    API.get(`/opportunities?category=${category}`)
      .then(res => setOpportunities(res.data))
      .finally(() => setLoading(false));
  }, [category]);

  const daysLeft = (deadline) => {
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? `${diff}d left` : 'Expired';
  };

  return (
    <div className="category-page">
      <div className="category-header" style={{ '--cat-color': meta.color }}>
        <span className="category-header-icon">{meta.icon}</span>
        <div>
          <h1>{meta.label}</h1>
          <p>{opportunities.length} opportunities available</p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : opportunities.length === 0 ? (
        <div className="empty-state">No {meta.label} available right now. Check back soon!</div>
      ) : (
        <div className="opportunities-list">
          {opportunities.map(opp => (
            <div key={opp._id} className="opp-card" onClick={() => navigate(`/opportunity/${opp._id}`)}>
              <div className="opp-card-left">
                <h3>{opp.title}</h3>
                <p className="opp-by">by {opp.conductedBy}</p>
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
