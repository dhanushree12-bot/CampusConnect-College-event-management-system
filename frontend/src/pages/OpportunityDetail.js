import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaCalendarAlt, FaLink, FaBuilding, FaArrowLeft,
  FaTrophy, FaCertificate, FaBriefcase, FaStar,
  FaMapMarkerAlt, FaMoneyBillWave, FaLayerGroup,
  FaUsers, FaGraduationCap, FaChalkboardTeacher
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';

// ── Reusable pieces ───────────────────────────────────────────────────────────
function Section({ icon, title, children }) {
  return (
    <div className="detail-section">
      <div className="detail-section-title">{icon} {title}</div>
      {children}
    </div>
  );
}

function Item({ icon, label, value }) {
  if (!value) return null;
  return (
    <div className="detail-item">
      {icon && <span className="detail-icon">{icon}</span>}
      <div><label>{label}</label><p>{value}</p></div>
    </div>
  );
}

function RoundsDisplay({ rounds }) {
  if (!rounds?.length) return null;
  return (
    <Section icon={<FaLayerGroup />} title={`Rounds (${rounds.length})`}>
      <div className="rounds-list">
        {rounds.map((r, i) => (
          <div key={i} className="round-detail-card">
            <div className="round-detail-header">Round {i + 1}</div>
            <p className="round-detail-desc">{r.description}</p>
            <div className="round-detail-meta">
              <span className={`mode-badge ${r.mode}`}>{r.mode}</span>
              {r.mode === 'offline' && r.place && (
                <span className="round-place"><FaMapMarkerAlt /> {r.place}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Hackathon ─────────────────────────────────────────────────────────────────
function HackathonDetail({ opp }) {
  const d = opp.details || {};
  const intern = d.internship || {};
  const certLabel = { none: 'Not Available', winner: 'Winner Certificate', participation: 'Participation Certificate', both: 'Winner + Participation Certificate' };

  return (
    <>
      <Section icon={<FaBuilding />} title="About">
        <div className="detail-grid">
          <Item icon={<FaBuilding />} label="Conducted By" value={opp.conductedBy} />
          <Item icon={<FaCalendarAlt />} label="Registration Opens" value={fmt(opp.registrationStartDate)} />
          <div className="detail-item deadline">
            <span className="detail-icon"><FaCalendarAlt /></span>
            <div><label>Deadline</label><p>{fmt(opp.deadline)}</p></div>
          </div>
          <div className="detail-item full-width">
            <div><label>Description</label><p>{opp.description}</p></div>
          </div>
        </div>
      </Section>

      <RoundsDisplay rounds={d.rounds} />

      <Section icon={<FaTrophy />} title="Prizes & Certificates">
        <div className="detail-grid">
          <Item icon={<FaMoneyBillWave />} label="Cash Prize" value={d.cashPrize || 'Not Available'} />
          <Item icon={<FaCertificate />} label="Certificates" value={certLabel[d.certificate] || 'Not Available'} />
        </div>
      </Section>

      <Section icon={<FaStar />} title="Winning Opportunities">
        {d.internshipAvailable === 'yes' ? (
          <div className="nested-detail-card">
            <div className="nested-detail-title"><FaBriefcase /> Internship for Winners</div>
            <div className="detail-grid">
              <Item icon={<FaMapMarkerAlt />} label="Mode" value={intern.mode} />
              {intern.mode === 'offline' && <Item icon={<FaMapMarkerAlt />} label="Location" value={intern.place} />}
              <Item icon={<FaMoneyBillWave />} label="Stipend" value={intern.stipend === 'yes' ? `₹${intern.stipendAmount}/month` : 'No Stipend'} />
              <Item icon={<FaBriefcase />} label="Converts to Full-Time Job" value={intern.convertsToJob === 'yes' ? 'Yes' : 'No'} />
              {intern.convertsToJob === 'yes' && <>
                <Item icon={<FaMoneyBillWave />} label="Job Salary" value={intern.jobSalary} />
                <Item icon={<FaMapMarkerAlt />} label="Job Mode" value={intern.jobMode + (intern.jobMode === 'offline' && intern.jobPlace ? ` — ${intern.jobPlace}` : '')} />
              </>}
            </div>
          </div>
        ) : (
          <Item icon={<FaBriefcase />} label="Internship for Winners" value="Not Available" />
        )}
        {d.winningOpportunity && d.winningOpportunity !== 'none' && (
          <div style={{ marginTop: '0.75rem' }}>
            <Item icon={<FaStar />} label="Other Opportunity"
              value={d.winningOpportunity === 'big_project' ? 'Work on a Big Project' : d.winningOpportunityOther} />
          </div>
        )}
      </Section>
    </>
  );
}

// ── Internship ────────────────────────────────────────────────────────────────
function InternshipDetail({ opp }) {
  const d = opp.details || {};
  return (
    <>
      <Section icon={<FaBuilding />} title="About">
        <div className="detail-grid">
          <Item icon={<FaBuilding />} label="Conducted By" value={opp.conductedBy} />
          <Item icon={<FaCalendarAlt />} label="Registration Opens" value={fmt(opp.registrationStartDate)} />
          <div className="detail-item deadline">
            <span className="detail-icon"><FaCalendarAlt /></span>
            <div><label>Deadline</label><p>{fmt(opp.deadline)}</p></div>
          </div>
          <Item icon={<FaMapMarkerAlt />} label="Mode" value={d.mode} />
          {d.mode === 'offline' && <Item icon={<FaMapMarkerAlt />} label="Location" value={d.place} />}
          <div className="detail-item full-width">
            <div><label>Eligibility Criteria</label><p>{d.eligibilityCriteria}</p></div>
          </div>
        </div>
      </Section>

      <RoundsDisplay rounds={d.rounds} />

      <Section icon={<FaMoneyBillWave />} title="Compensation">
        <div className="detail-grid">
          <Item icon={<FaMoneyBillWave />} label="Type" value={d.paid === 'paid' ? `Paid — ${d.amount}` : 'Unpaid'} />
          <Item icon={<FaMoneyBillWave />} label="Stipend" value={d.stipend === 'yes' ? `₹${d.stipendAmount}/month` : 'No Stipend'} />
          <Item icon={<FaBriefcase />} label="Full-Time Conversion" value={d.fullTimeConversion === 'yes' ? `Yes — ${d.ctcLPA} LPA` : 'No'} />
          <Item icon={<FaCertificate />} label="Certificate" value={d.certificate === 'yes' ? 'Available' : 'Not Available'} />
        </div>
      </Section>
    </>
  );
}

// ── Campus Recruitment ────────────────────────────────────────────────────────
function CampusDetail({ opp }) {
  const d = opp.details || {};
  return (
    <>
      <Section icon={<FaBuilding />} title="Company Details">
        <div className="detail-grid">
          <Item icon={<FaBuilding />} label="Recruited By" value={d.companyName} />
          <Item icon={<FaCalendarAlt />} label="Registration Opens" value={fmt(opp.registrationStartDate)} />
          <div className="detail-item deadline">
            <span className="detail-icon"><FaCalendarAlt /></span>
            <div><label>Deadline</label><p>{fmt(opp.deadline)}</p></div>
          </div>
          <Item icon={<FaMapMarkerAlt />} label="Mode" value={d.mode} />
          {d.mode === 'offline' && <Item icon={<FaMapMarkerAlt />} label="Campus Location" value={d.place} />}
          <div className="detail-item full-width">
            <div><label>Eligibility Criteria</label><p>{d.eligibilityCriteria}</p></div>
          </div>
        </div>
      </Section>

      <RoundsDisplay rounds={d.rounds} />

      <Section icon={<FaMoneyBillWave />} title="Offer">
        <div className="detail-grid">
          <Item icon={<FaMoneyBillWave />} label="Salary" value={d.salaryLPA ? `${d.salaryLPA} LPA` : '—'} />
        </div>
      </Section>
    </>
  );
}

// ── Scholarship ───────────────────────────────────────────────────────────────
function ScholarshipDetail({ opp }) {
  const d = opp.details || {};
  return (
    <Section icon={<FaGraduationCap />} title="Scholarship Details">
      <div className="detail-grid">
        <Item icon={<FaBuilding />} label="Provided By" value={d.providedBy} />
        <Item icon={<FaUsers />} label="Applicable To" value={d.eligibility === 'female' ? 'Specifically for Females' : 'Common to All'} />
        <Item icon={<FaCalendarAlt />} label="Registration Opens" value={fmt(opp.registrationStartDate)} />
        <div className="detail-item deadline">
          <span className="detail-icon"><FaCalendarAlt /></span>
          <div><label>Deadline</label><p>{fmt(opp.deadline)}</p></div>
        </div>
        <Item icon={<FaMoneyBillWave />} label="Scholarship Amount" value={d.amount} />
        <div className="detail-item full-width">
          <div><label>Eligibility Criteria</label><p>{d.eligibilityCriteria}</p></div>
        </div>
      </div>
    </Section>
  );
}

// ── Workshop ──────────────────────────────────────────────────────────────────
function WorkshopDetail({ opp }) {
  const d = opp.details || {};
  return (
    <Section icon={<FaChalkboardTeacher />} title="Workshop Details">
      <div className="detail-grid">
        <Item icon={<FaBuilding />} label="Conducted By" value={d.conductedBy} />
        <Item icon={<FaCalendarAlt />} label="Registration Opens" value={fmt(opp.registrationStartDate)} />
        <div className="detail-item deadline">
          <span className="detail-icon"><FaCalendarAlt /></span>
          <div><label>Deadline</label><p>{fmt(opp.deadline)}</p></div>
        </div>
        <Item icon={<FaMoneyBillWave />} label="Fee" value={d.paid === 'paid' ? `Paid — ₹${d.amount}` : 'Free'} />
        <Item icon={<FaMapMarkerAlt />} label="Mode" value={d.mode} />
        {d.mode === 'offline' && <Item icon={<FaMapMarkerAlt />} label="Location" value={d.place} />}
        <Item icon={<FaCalendarAlt />} label="Duration" value={d.numberOfDays ? `${d.numberOfDays} day(s)` : '—'} />
        <Item icon={<FaCertificate />} label="Certificate" value={d.certificate === 'yes' ? 'Available' : 'Not Available'} />
      </div>
    </Section>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [opp, setOpp] = useState(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    API.get(`/opportunities/${id}`).then(res => setOpp(res.data));
  }, [id]);

  const handleBookmark = async () => {
    if (!user) return navigate('/login');
    try {
      await API.post(`/opportunities/${id}/register`);
      setBookmarked(true);
      setMsg('Bookmarked! Visit your dashboard to view saved opportunities.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Already bookmarked');
    }
  };

  if (!opp) return <div className="loading">Loading...</div>;

  const detailMap = {
    hackathon: <HackathonDetail opp={opp} />,
    internship: <InternshipDetail opp={opp} />,
    campus_recruitment: <CampusDetail opp={opp} />,
    scholarship: <ScholarshipDetail opp={opp} />,
    workshop: <WorkshopDetail opp={opp} />,
  };

  const regLink = opp.registrationLink || opp.details?.registrationLink;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <div>
            <div className="detail-category-tag">{opp.category.replace('_', ' ')}</div>
            <h1>{opp.title}</h1>
          </div>
        </div>

        {detailMap[opp.category]}

        <div className="detail-actions" style={{ marginTop: '1.5rem' }}>
          {regLink && (
            <a href={regLink} target="_blank" rel="noreferrer" className="btn-register">
              <FaLink /> Register Now
            </a>
          )}
          {user?.role === 'student' && (
            <button className={`btn-track ${bookmarked ? 'tracked' : ''}`} onClick={handleBookmark} disabled={bookmarked}>
              {bookmarked ? '✓ Bookmarked' : '🔖 Bookmark'}
            </button>
          )}
          {!user && (
            <button className="btn-track" onClick={() => navigate('/login')}>🔖 Bookmark</button>
          )}
        </div>
        {msg && <p className="success-msg">{msg}</p>}

        {user?.role === 'admin' && (
          <div className="admin-actions">
            <div className="registered-count">
              👥 <strong>{opp.registeredCount || 0}</strong> student{opp.registeredCount !== 1 ? 's' : ''} registered
            </div>
            <button className="btn-edit" onClick={() => navigate(`/admin/edit/${opp._id}`)}>✏️ Edit</button>
          </div>
        )}
      </div>
    </div>
  );
}
