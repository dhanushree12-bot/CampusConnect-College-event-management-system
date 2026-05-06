import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';

// ── Shared ────────────────────────────────────────────────────────────────────
const emptyRound = { description: '', mode: 'online', place: '' };

function RoundsSection({ rounds, onChange }) {
  const updateRound = (i, val) => { const r = [...rounds]; r[i] = val; onChange(r); };
  const removeRound = (i) => onChange(rounds.filter((_, idx) => idx !== i));
  return (
    <>
      <div className="section-divider"><span>Rounds</span></div>
      <div className="form-group">
        <label>Number of Rounds</label>
        <select value={rounds.length} onChange={e => {
          const n = parseInt(e.target.value);
          if (n > rounds.length) onChange([...rounds, ...Array(n - rounds.length).fill(null).map(() => ({ ...emptyRound }))]);
          else onChange(rounds.slice(0, n));
        }}>
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      {rounds.map((round, i) => (
        <div className="round-card" key={i}>
          <div className="round-card-header">
            <span>Round {i + 1}</span>
            {rounds.length > 1 && <button type="button" className="round-remove-btn" onClick={() => removeRound(i)}>✕</button>}
          </div>
          <div className="form-group">
            <label>Round Description</label>
            <textarea rows={2} placeholder="What happens in this round?" value={round.description}
              onChange={e => updateRound(i, { ...round, description: e.target.value })} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Mode</label>
              <select value={round.mode} onChange={e => updateRound(i, { ...round, mode: e.target.value, place: '' })}>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
            {round.mode === 'offline' && (
              <div className="form-group">
                <label>Place</label>
                <input placeholder="Venue / City" value={round.place}
                  onChange={e => updateRound(i, { ...round, place: e.target.value })} required />
              </div>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

// ── Hackathon ─────────────────────────────────────────────────────────────────
const emptyHackathon = {
  description: '', conductedBy: '', registrationLink: '',
  registrationStartDate: '', deadline: '',
  rounds: [{ ...emptyRound }],
  cashPrize: '', certificate: 'none',
  internshipAvailable: 'no',
  internship: { mode: 'online', place: '', stipend: 'no', stipendAmount: '', convertsToJob: 'no', jobSalary: '', jobMode: 'online', jobPlace: '' },
  winningOpportunity: 'none', winningOpportunityOther: ''
};

function HackathonForm({ data, onChange }) {
  const f = (field, val) => onChange({ ...data, [field]: val });
  const fi = (field, val) => onChange({ ...data, internship: { ...data.internship, [field]: val } });
  return (
    <>
      <div className="form-group">
        <label>Description</label>
        <textarea rows={3} placeholder="About this hackathon..." value={data.description}
          onChange={e => f('description', e.target.value)} required />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Conducted By</label>
          <input placeholder="Organization / College" value={data.conductedBy}
            onChange={e => f('conductedBy', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Registration Link</label>
          <input type="url" placeholder="https://..." value={data.registrationLink}
            onChange={e => f('registrationLink', e.target.value)} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Registration Start Date</label>
          <input type="date" value={data.registrationStartDate}
            onChange={e => f('registrationStartDate', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={data.deadline}
            onChange={e => f('deadline', e.target.value)} required />
        </div>
      </div>

      <RoundsSection rounds={data.rounds} onChange={val => f('rounds', val)} />

      <div className="section-divider"><span>Prizes & Certificates</span></div>
      <div className="form-row">
        <div className="form-group">
          <label>Cash Prize (if available)</label>
          <input placeholder="e.g. ₹50,000 or leave blank" value={data.cashPrize}
            onChange={e => f('cashPrize', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Certificates Available</label>
          <select value={data.certificate} onChange={e => f('certificate', e.target.value)}>
            <option value="none">Not Available</option>
            <option value="winner">Winner Certificate</option>
            <option value="participation">Participation Certificate</option>
            <option value="both">Both (Winner + Participation)</option>
          </select>
        </div>
      </div>

      <div className="section-divider"><span>Winning Opportunities</span></div>
      <div className="form-group">
        <label>Internship Available for Winners?</label>
        <select value={data.internshipAvailable} onChange={e => f('internshipAvailable', e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>
      {data.internshipAvailable === 'yes' && (
        <div className="nested-card">
          <div className="form-row">
            <div className="form-group">
              <label>Internship Mode</label>
              <select value={data.internship.mode} onChange={e => fi('mode', e.target.value)}>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
            {data.internship.mode === 'offline' && (
              <div className="form-group">
                <label>Internship Place</label>
                <input placeholder="City / Office" value={data.internship.place}
                  onChange={e => fi('place', e.target.value)} required />
              </div>
            )}
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Stipend Available?</label>
              <select value={data.internship.stipend} onChange={e => fi('stipend', e.target.value)}>
                <option value="no">No Stipend</option>
                <option value="yes">Yes, with Stipend</option>
              </select>
            </div>
            {data.internship.stipend === 'yes' && (
              <div className="form-group">
                <label>Stipend Amount (₹/month)</label>
                <input placeholder="e.g. 15000" value={data.internship.stipendAmount}
                  onChange={e => fi('stipendAmount', e.target.value)} required />
              </div>
            )}
          </div>
          <div className="form-group">
            <label>Converts to Full-Time Job?</label>
            <select value={data.internship.convertsToJob} onChange={e => fi('convertsToJob', e.target.value)}>
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>
          {data.internship.convertsToJob === 'yes' && (
            <div className="nested-card" style={{ marginTop: '0.5rem' }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Job Mode</label>
                  <select value={data.internship.jobMode} onChange={e => fi('jobMode', e.target.value)}>
                    <option value="online">Online / Remote</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>
                {data.internship.jobMode === 'offline' && (
                  <div className="form-group">
                    <label>Job Location</label>
                    <input placeholder="City / Office" value={data.internship.jobPlace}
                      onChange={e => fi('jobPlace', e.target.value)} required />
                  </div>
                )}
              </div>
              <div className="form-group">
                <label>Job Salary (LPA)</label>
                <input placeholder="e.g. 6 LPA" value={data.internship.jobSalary}
                  onChange={e => fi('jobSalary', e.target.value)} required />
              </div>
            </div>
          )}
        </div>
      )}
      <div className="form-group" style={{ marginTop: '1rem' }}>
        <label>Other Winning Opportunities</label>
        <select value={data.winningOpportunity} onChange={e => f('winningOpportunity', e.target.value)}>
          <option value="none">None</option>
          <option value="big_project">Work on a Big Project</option>
          <option value="other">Other (specify)</option>
        </select>
      </div>
      {data.winningOpportunity === 'other' && (
        <div className="form-group">
          <label>Describe the Opportunity</label>
          <textarea rows={2} placeholder="What opportunities are available for winners?"
            value={data.winningOpportunityOther}
            onChange={e => f('winningOpportunityOther', e.target.value)} required />
        </div>
      )}
    </>
  );
}

// ── Internship ────────────────────────────────────────────────────────────────
const emptyInternship = {
  conductedBy: '', registrationStartDate: '', deadline: '',
  eligibilityCriteria: '', registrationLink: '',
  rounds: [{ ...emptyRound }],
  paid: 'unpaid', amount: '',
  stipend: 'no', stipendAmount: '',
  fullTimeConversion: 'no', ctcLPA: '',
  certificate: 'no',
  mode: 'online', place: ''
};

function InternshipForm({ data, onChange }) {
  const f = (field, val) => onChange({ ...data, [field]: val });
  return (
    <>
      <div className="form-row">
        <div className="form-group">
          <label>Conducted By</label>
          <input placeholder="Company / Organization" value={data.conductedBy}
            onChange={e => f('conductedBy', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Registration Link</label>
          <input type="url" placeholder="https://..." value={data.registrationLink}
            onChange={e => f('registrationLink', e.target.value)} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Registration Start Date</label>
          <input type="date" value={data.registrationStartDate}
            onChange={e => f('registrationStartDate', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={data.deadline}
            onChange={e => f('deadline', e.target.value)} required />
        </div>
      </div>
      <div className="form-group">
        <label>Eligibility Criteria</label>
        <textarea rows={2} placeholder="Who can apply?" value={data.eligibilityCriteria}
          onChange={e => f('eligibilityCriteria', e.target.value)} required />
      </div>

      <RoundsSection rounds={data.rounds} onChange={val => f('rounds', val)} />

      <div className="section-divider"><span>Compensation</span></div>
      <div className="form-row">
        <div className="form-group">
          <label>Paid or Unpaid?</label>
          <select value={data.paid} onChange={e => f('paid', e.target.value)}>
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
          </select>
        </div>
        {data.paid === 'paid' && (
          <div className="form-group">
            <label>Amount (₹)</label>
            <input placeholder="e.g. ₹10,000" value={data.amount}
              onChange={e => f('amount', e.target.value)} required />
          </div>
        )}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Stipend?</label>
          <select value={data.stipend} onChange={e => f('stipend', e.target.value)}>
            <option value="no">Without Stipend</option>
            <option value="yes">With Stipend</option>
          </select>
        </div>
        {data.stipend === 'yes' && (
          <div className="form-group">
            <label>Stipend Amount (₹/month)</label>
            <input placeholder="e.g. 15000" value={data.stipendAmount}
              onChange={e => f('stipendAmount', e.target.value)} required />
          </div>
        )}
      </div>

      <div className="section-divider"><span>Job & Certificate</span></div>
      <div className="form-row">
        <div className="form-group">
          <label>Full-Time Conversion?</label>
          <select value={data.fullTimeConversion} onChange={e => f('fullTimeConversion', e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        {data.fullTimeConversion === 'yes' && (
          <div className="form-group">
            <label>CTC (LPA)</label>
            <input placeholder="e.g. 6 LPA" value={data.ctcLPA}
              onChange={e => f('ctcLPA', e.target.value)} required />
          </div>
        )}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Certificate Available?</label>
          <select value={data.certificate} onChange={e => f('certificate', e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div className="form-group">
          <label>Mode</label>
          <select value={data.mode} onChange={e => f('mode', e.target.value)}>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
      </div>
      {data.mode === 'offline' && (
        <div className="form-group">
          <label>Location</label>
          <input placeholder="City / Office" value={data.place}
            onChange={e => f('place', e.target.value)} required />
        </div>
      )}
    </>
  );
}

// ── Campus Recruitment ────────────────────────────────────────────────────────
const emptyCampus = {
  companyName: '', registrationStartDate: '', deadline: '',
  eligibilityCriteria: '',
  rounds: [{ ...emptyRound }],
  mode: 'online', place: '',
  salaryLPA: ''
};

function CampusRecruitmentForm({ data, onChange }) {
  const f = (field, val) => onChange({ ...data, [field]: val });
  return (
    <>
      <div className="form-row">
        <div className="form-group">
          <label>Recruited By</label>
          <input placeholder="e.g. TCS, Infosys" value={data.companyName}
            onChange={e => f('companyName', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Mode</label>
          <select value={data.mode} onChange={e => f('mode', e.target.value)}>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
      </div>
      {data.mode === 'offline' && (
        <div className="form-group">
          <label>Campus Location</label>
          <input placeholder="College / City" value={data.place}
            onChange={e => f('place', e.target.value)} required />
        </div>
      )}
      <div className="form-row">
        <div className="form-group">
          <label>Registration Start Date</label>
          <input type="date" value={data.registrationStartDate}
            onChange={e => f('registrationStartDate', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={data.deadline}
            onChange={e => f('deadline', e.target.value)} required />
        </div>
      </div>
      <div className="form-group">
        <label>Eligibility Criteria</label>
        <textarea rows={2} placeholder="CGPA, branch, year of passing..." value={data.eligibilityCriteria}
          onChange={e => f('eligibilityCriteria', e.target.value)} required />
      </div>

      <RoundsSection rounds={data.rounds} onChange={val => f('rounds', val)} />

      <div className="section-divider"><span>Offer Details</span></div>
      <div className="form-group">
        <label>Salary (LPA)</label>
        <input placeholder="e.g. 6 LPA" value={data.salaryLPA}
          onChange={e => f('salaryLPA', e.target.value)} required />
      </div>
    </>
  );
}

// ── Scholarship ───────────────────────────────────────────────────────────────
const emptyScholarship = {
  providedBy: '', eligibility: 'all', registrationStartDate: '', deadline: '',
  eligibilityCriteria: '', amount: '', registrationLink: ''
};

function ScholarshipForm({ data, onChange }) {
  const f = (field, val) => onChange({ ...data, [field]: val });
  return (
    <>
      <div className="form-row">
        <div className="form-group">
          <label>Provided By</label>
          <input placeholder="Government / Organization" value={data.providedBy}
            onChange={e => f('providedBy', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Applicable To</label>
          <select value={data.eligibility} onChange={e => f('eligibility', e.target.value)}>
            <option value="all">Common to All</option>
            <option value="female">Specifically for Females</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Registration Start Date</label>
          <input type="date" value={data.registrationStartDate}
            onChange={e => f('registrationStartDate', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={data.deadline}
            onChange={e => f('deadline', e.target.value)} required />
        </div>
      </div>
      <div className="form-group">
        <label>Eligibility Criteria</label>
        <textarea rows={2} placeholder="Income limit, marks, category..." value={data.eligibilityCriteria}
          onChange={e => f('eligibilityCriteria', e.target.value)} required />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Scholarship Amount (₹)</label>
          <input placeholder="e.g. ₹50,000/year" value={data.amount}
            onChange={e => f('amount', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Registration Link</label>
          <input type="url" placeholder="https://..." value={data.registrationLink}
            onChange={e => f('registrationLink', e.target.value)} required />
        </div>
      </div>
    </>
  );
}

// ── Workshop ──────────────────────────────────────────────────────────────────
const emptyWorkshop = {
  conductedBy: '', registrationStartDate: '', deadline: '',
  paid: 'unpaid', amount: '',
  mode: 'online', place: '',
  numberOfDays: '', certificate: 'no',
  registrationLink: ''
};

function WorkshopForm({ data, onChange }) {
  const f = (field, val) => onChange({ ...data, [field]: val });
  return (
    <>
      <div className="form-row">
        <div className="form-group">
          <label>Conducted By</label>
          <input placeholder="Organization / College" value={data.conductedBy}
            onChange={e => f('conductedBy', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Registration Link</label>
          <input type="url" placeholder="https://..." value={data.registrationLink}
            onChange={e => f('registrationLink', e.target.value)} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Registration Start Date</label>
          <input type="date" value={data.registrationStartDate}
            onChange={e => f('registrationStartDate', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={data.deadline}
            onChange={e => f('deadline', e.target.value)} required />
        </div>
      </div>

      <div className="section-divider"><span>Details</span></div>
      <div className="form-row">
        <div className="form-group">
          <label>Paid or Unpaid?</label>
          <select value={data.paid} onChange={e => f('paid', e.target.value)}>
            <option value="unpaid">Unpaid (Free)</option>
            <option value="paid">Paid</option>
          </select>
        </div>
        {data.paid === 'paid' && (
          <div className="form-group">
            <label>Amount (₹)</label>
            <input placeholder="e.g. ₹500" value={data.amount}
              onChange={e => f('amount', e.target.value)} required />
          </div>
        )}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Mode</label>
          <select value={data.mode} onChange={e => f('mode', e.target.value)}>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
        {data.mode === 'offline' && (
          <div className="form-group">
            <label>Location</label>
            <input placeholder="Venue / City" value={data.place}
              onChange={e => f('place', e.target.value)} required />
          </div>
        )}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Number of Days</label>
          <input type="number" min="1" placeholder="e.g. 3" value={data.numberOfDays}
            onChange={e => f('numberOfDays', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Certificate Available?</label>
          <select value={data.certificate} onChange={e => f('certificate', e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>
    </>
  );
}

// ── defaults map ──────────────────────────────────────────────────────────────
const defaultData = {
  hackathon: emptyHackathon,
  internship: emptyInternship,
  campus_recruitment: emptyCampus,
  scholarship: emptyScholarship,
  workshop: emptyWorkshop
};

// ── Main AdminForm ────────────────────────────────────────────────────────────
export default function AdminForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [base, setBase] = useState({ title: '', category: 'hackathon' });
  const [details, setDetails] = useState({ ...emptyHackathon });
  const [error, setError] = useState('');

  // when category changes reset details to that category's defaults
  const handleCategoryChange = (cat) => {
    setBase(p => ({ ...p, category: cat }));
    setDetails({ ...defaultData[cat] });
  };

  useEffect(() => {
    if (isEdit) {
      API.get(`/opportunities/${id}`).then(res => {
        const d = res.data;
        setBase({ title: d.title, category: d.category });
        const def = defaultData[d.category] || {};
        setDetails({ ...def, ...(d.details || {}), });
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const cat = base.category;

      // date validation
      const start = new Date(details.registrationStartDate);
      const end = new Date(details.deadline);
      if (details.registrationStartDate && details.deadline && start >= end) {
        setError('Registration start date must be before the deadline.');
        return;
      }

      // build top-level fields the model requires from the details object
      const payload = {
        title: base.title,
        category: cat,
        details,
        registrationStartDate: details.registrationStartDate,
        deadline: details.deadline,
        registrationLink: details.registrationLink || '',
        description: details.description || ' ',
        eligibilityCriteria: details.eligibilityCriteria || '',
        mode: details.mode || 'online',
        place: details.place || '',
        conductedBy:
          cat === 'campus_recruitment' ? (details.companyName || '') :
          cat === 'scholarship'        ? (details.providedBy || '') :
          (details.conductedBy || ''),
      };

      if (isEdit) await API.put(`/opportunities/${id}`, payload);
      else await API.post('/opportunities', payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    }
  };

  const formMap = {
    hackathon: <HackathonForm data={details} onChange={setDetails} />,
    internship: <InternshipForm data={details} onChange={setDetails} />,
    campus_recruitment: <CampusRecruitmentForm data={details} onChange={setDetails} />,
    scholarship: <ScholarshipForm data={details} onChange={setDetails} />,
    workshop: <WorkshopForm data={details} onChange={setDetails} />,
  };

  return (
    <div className="admin-form-page">
      <div className="page-header">
        <h2>{isEdit ? '✏️ Edit Opportunity' : '＋ Post New Opportunity'}</h2>
      </div>
      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select value={base.category} onChange={e => handleCategoryChange(e.target.value)}>
              <option value="hackathon">Hackathon</option>
              <option value="internship">Internship</option>
              <option value="campus_recruitment">Campus Recruitment</option>
              <option value="scholarship">Scholarship</option>
              <option value="workshop">Workshop</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>{{
            hackathon: 'Hackathon Name',
            internship: 'Intern Name',
            campus_recruitment: 'Title',
            scholarship: 'Scholarship Name',
            workshop: 'Workshop Name'
          }[base.category]}</label>
          <input placeholder={{
            hackathon: 'e.g. HackFest 2025',
            internship: 'e.g. Google Summer Internship',
            campus_recruitment: 'e.g. TCS NQT 2025',
            scholarship: 'e.g. National Merit Scholarship',
            workshop: 'e.g. React Bootcamp'
          }[base.category]} value={base.title}
            onChange={e => setBase(p => ({ ...p, title: e.target.value }))} required />
        </div>

        {formMap[base.category]}

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/')}>Cancel</button>
          <button type="submit" className="btn-primary" style={{ width: 'auto' }}>
            {isEdit ? 'Update' : 'Post Opportunity'}
          </button>
        </div>
      </form>
    </div>
  );
}
