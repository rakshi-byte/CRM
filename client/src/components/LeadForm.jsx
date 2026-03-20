import { useState } from 'react';
import './LeadForm.css';

const DEFAULT_SOURCE = 'Website';
const SOURCES = ['Website', 'Landing Page', 'Referral', 'Social', 'Other'];

export default function LeadForm({ onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState(DEFAULT_SOURCE);
  const [followUpDate, setFollowUpDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      source: source || DEFAULT_SOURCE,
      followUpDate: followUpDate ? new Date(followUpDate).toISOString() : null,
    });
    setName('');
    setEmail('');
    setSource(DEFAULT_SOURCE);
    setFollowUpDate('');
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal lead-form-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Add New Lead</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Name <span className="required">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            required
            autoFocus
          />
          <label>
            Email <span className="required">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            required
          />
          <label>Source</label>
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <label>Follow-up date (optional)</label>
          <input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
          />
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
