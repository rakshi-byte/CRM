import './LeadToolbar.css';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'converted', label: 'Converted' },
];

const SOURCE_OPTIONS = [
  { value: '', label: 'All sources' },
  { value: 'Website', label: 'Website' },
  { value: 'Landing Page', label: 'Landing Page' },
  { value: 'Referral', label: 'Referral' },
  { value: 'Social', label: 'Social' },
  { value: 'Other', label: 'Other' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name-az', label: 'Name A–Z' },
  { value: 'name-za', label: 'Name Z–A' },
  { value: 'status', label: 'Status' },
];

export default function LeadToolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sourceFilter,
  onSourceFilterChange,
  sortBy,
  onSortByChange,
  onExportCSV,
  resultCount,
}) {
  return (
    <div className="lead-toolbar">
      <div className="toolbar-row">
        <input
          type="search"
          className="search-input"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value || 'all'} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={sourceFilter}
          onChange={(e) => onSourceFilterChange(e.target.value)}
        >
          {SOURCE_OPTIONS.map((o) => (
            <option key={o.value || 'all'} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button type="button" className="btn btn-ghost" onClick={onExportCSV}>
          Export CSV
        </button>
      </div>
      {resultCount !== null && (
        <p className="toolbar-result-count">
          Showing {resultCount} lead{resultCount !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
