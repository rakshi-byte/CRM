/**
 * Export leads to CSV and trigger download.
 * @param {Array} leads - Array of lead objects
 * @param {string} filename - Optional filename (default: leads-export.csv)
 */
export function exportLeadsToCSV(leads, filename = 'leads-export.csv') {
  if (!leads || leads.length === 0) {
    return;
  }
  const headers = ['Name', 'Email', 'Source', 'Status', 'Follow-up date', 'Created', 'Notes'];
  const row = (lead) => {
    const notes = (lead.notes || []).map((n) => n.text).join(' | ');
    const followUp = lead.followUpDate
      ? new Date(lead.followUpDate).toLocaleDateString()
      : '';
    const created = lead.createdAt
      ? new Date(lead.createdAt).toLocaleDateString()
      : '';
    return [
      escapeCsv(lead.name),
      escapeCsv(lead.email),
      escapeCsv(lead.source || ''),
      escapeCsv(lead.status || ''),
      escapeCsv(followUp),
      escapeCsv(created),
      escapeCsv(notes),
    ].join(',');
  };
  const escapeCsv = (val) => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const csv = [headers.join(','), ...leads.map(row)].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
