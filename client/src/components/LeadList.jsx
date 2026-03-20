import './LeadList.css';

function formatShortDate(d) {
  if (!d) return '—';
  const date = new Date(d);
  if (isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, { dateStyle: 'short' });
}

export default function LeadList({
  leads,
  statusOptions,
  onStatusChange,
  onSelectLead,
  onDeleteLead,
}) {
  if (leads.length === 0) {
    return (
      <div className="lead-list-empty">
        <p>No leads yet. Add your first lead from a contact form or manually.</p>
      </div>
    );
  }

  return (
    <div className="lead-list-wrap">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Source</th>
            <th>Status</th>
            <th>Follow-up</th>
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} className="lead-row">
              <td>
                <button
                  type="button"
                  className="link-name"
                  onClick={() => onSelectLead(lead)}
                >
                  {lead.name}
                </button>
              </td>
              <td className="cell-email">{lead.email}</td>
              <td>{lead.source || '—'}</td>
              <td>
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
              </td>
              <td className="cell-followup">{formatShortDate(lead.followUpDate)}</td>
              <td className="cell-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onSelectLead(lead)}
                >
                  View
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => onDeleteLead(lead._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
