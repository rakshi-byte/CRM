import './Stats.css';

export default function Stats({ leads }) {
  const newCount = leads.filter((l) => l.status === 'new').length;
  const contactedCount = leads.filter((l) => l.status === 'contacted').length;
  const convertedCount = leads.filter((l) => l.status === 'converted').length;

  return (
    <div className="stats">
      <div className="stat-card stat-new">
        <span className="stat-value">{newCount}</span>
        <span className="stat-label">New</span>
      </div>
      <div className="stat-card stat-contacted">
        <span className="stat-value">{contactedCount}</span>
        <span className="stat-label">Contacted</span>
      </div>
      <div className="stat-card stat-converted">
        <span className="stat-value">{convertedCount}</span>
        <span className="stat-label">Converted</span>
      </div>
      <div className="stat-card stat-total">
        <span className="stat-value">{leads.length}</span>
        <span className="stat-label">Total</span>
      </div>
    </div>
  );
}
