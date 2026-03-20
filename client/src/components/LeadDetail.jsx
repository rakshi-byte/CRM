import { useState, useEffect } from 'react';
import './LeadDetail.css';

function formatDate(d) {
  if (!d) return '—';
  const date = new Date(d);
  if (isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function toInputDate(d) {
  if (!d) return '';
  const date = new Date(d);
  if (isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export default function LeadDetail({
  lead,
  statusOptions,
  onStatusChange,
  onAddNote,
  onUpdateLead,
  onClose,
  onDelete,
}) {
  const [noteText, setNoteText] = useState('');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(lead.name);
  const [editEmail, setEditEmail] = useState(lead.email);
  const [editSource, setEditSource] = useState(lead.source || 'Website');
  const [editFollowUpDate, setEditFollowUpDate] = useState(toInputDate(lead.followUpDate));

  useEffect(() => {
    setEditName(lead.name);
    setEditEmail(lead.email);
    setEditSource(lead.source || 'Website');
    setEditFollowUpDate(toInputDate(lead.followUpDate));
  }, [lead._id, lead.name, lead.email, lead.source, lead.followUpDate]);

  const handleAddNote = (e) => {
    e.preventDefault();
    const text = noteText.trim();
    if (!text) return;
    onAddNote(lead._id, text);
    setNoteText('');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    onUpdateLead(lead._id, {
      name: editName.trim(),
      email: editEmail.trim(),
      source: editSource || 'Website',
      followUpDate: editFollowUpDate ? new Date(editFollowUpDate).toISOString() : null,
    });
    setEditing(false);
  };

  const SOURCES = ['Website', 'Landing Page', 'Referral', 'Social', 'Other'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal lead-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            {editing ? (
              <form onSubmit={handleSaveEdit} className="detail-edit-form">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Name"
                  required
                />
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="Email"
                  required
                />
                <select
                  value={editSource}
                  onChange={(e) => setEditSource(e.target.value)}
                >
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <label className="detail-edit-label">
                  Follow-up date
                  <input
                    type="date"
                    value={editFollowUpDate}
                    onChange={(e) => setEditFollowUpDate(e.target.value)}
                  />
                </label>
                <div className="detail-edit-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h2 className="detail-name">{lead.name}</h2>
                <p className="detail-email">{lead.email}</p>
                <p className="detail-meta">
                  Source: {lead.source || '—'} · Added {formatDate(lead.createdAt)}
                </p>
                {lead.followUpDate && (
                  <p className="detail-followup">
                    Follow-up: {formatDate(lead.followUpDate)}
                  </p>
                )}
              </>
            )}
          </div>
          {!editing && (
            <div className="detail-header-actions">
              <select
                className={`status-select status-${lead.status}`}
                value={lead.status}
                onChange={(e) => onStatusChange(lead._id, e.target.value)}
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(true)}>
                Edit
              </button>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Close
              </button>
              <button type="button" className="btn btn-danger" onClick={onDelete}>
                Delete
              </button>
            </div>
          )}
        </div>

        {!editing && (
          <section className="detail-section">
            <h3>Notes & Follow-ups</h3>
            <form onSubmit={handleAddNote} className="note-form">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a note or follow-up…"
                rows={2}
              />
              <button type="submit" className="btn btn-primary">
                Add Note
              </button>
            </form>
            <ul className="note-list">
              {lead.notes && lead.notes.length > 0 ? (
                [...lead.notes]
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((note) => (
                    <li key={note._id || note.createdAt} className="note-item">
                      <p className="note-text">{note.text}</p>
                      <time className="note-date">{formatDate(note.createdAt)}</time>
                    </li>
                  ))
              ) : (
                <li className="note-empty">No notes yet.</li>
              )}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
