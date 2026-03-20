import { useState, useEffect, useMemo } from 'react';
import { getLeads, createLead, updateLead, deleteLead, addNote } from './api';
import LeadList from './components/LeadList';
import LeadForm from './components/LeadForm';
import LeadDetail from './components/LeadDetail';
import LeadToolbar from './components/LeadToolbar';
import Stats from './components/Stats';
import { exportLeadsToCSV } from './utils/exportCSV';
import './App.css';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'converted', label: 'Converted' },
];

function filterAndSortLeads(leads, search, statusFilter, sourceFilter, sortBy) {
  let result = [...leads];
  const q = (search || '').toLowerCase().trim();
  if (q) {
    result = result.filter(
      (l) =>
        (l.name || '').toLowerCase().includes(q) ||
        (l.email || '').toLowerCase().includes(q)
    );
  }
  if (statusFilter) {
    result = result.filter((l) => l.status === statusFilter);
  }
  if (sourceFilter) {
    result = result.filter((l) => (l.source || '') === sourceFilter);
  }
  if (sortBy === 'newest') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sortBy === 'name-az') {
    result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  } else if (sortBy === 'name-za') {
    result.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
  } else if (sortBy === 'status') {
    const order = { new: 0, contacted: 1, converted: 2 };
    result.sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3));
  }
  return result;
}

export default function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getLeads();
      setLeads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleCreateLead = async (formData) => {
    await createLead(formData);
    setShowForm(false);
    loadLeads();
  };

  const handleUpdateStatus = async (id, status) => {
    await updateLead(id, { status });
    if (selectedLead?._id === id) {
      setSelectedLead((prev) => (prev ? { ...prev, status } : null));
    }
    loadLeads();
  };

  const handleAddNote = async (leadId, text) => {
    const updated = await addNote(leadId, text);
    if (selectedLead?._id === leadId) {
      setSelectedLead(updated);
    }
    loadLeads();
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await deleteLead(id);
    if (selectedLead?._id === id) setSelectedLead(null);
    loadLeads();
  };

  const handleUpdateLead = async (id, data) => {
    const updated = await updateLead(id, data);
    if (selectedLead?._id === id) setSelectedLead(updated);
    loadLeads();
  };

  const filteredLeads = useMemo(
    () => filterAndSortLeads(leads, search, statusFilter, sourceFilter, sortBy),
    [leads, search, statusFilter, sourceFilter, sortBy]
  );

  const handleExportCSV = () => {
    exportLeadsToCSV(filteredLeads);
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Lead CRM</h1>
        <p className="tagline">Manage leads from your website</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Lead
        </button>
      </header>

      {showForm && (
        <LeadForm
          onSubmit={handleCreateLead}
          onCancel={() => setShowForm(false)}
        />
      )}

      {error && (
        <div className="banner banner-error">
          {error}. Make sure the server is running and MongoDB is connected.
        </div>
      )}

      {loading ? (
        <div className="loading">Loading leads…</div>
      ) : (
        <>
          <Stats leads={leads} />
          <LeadToolbar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sourceFilter={sourceFilter}
            onSourceFilterChange={setSourceFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            onExportCSV={handleExportCSV}
            resultCount={filteredLeads.length}
          />
          <LeadList
            leads={filteredLeads}
            statusOptions={STATUS_OPTIONS}
            onStatusChange={handleUpdateStatus}
            onSelectLead={setSelectedLead}
            onDeleteLead={handleDeleteLead}
          />
        </>
      )}

      {selectedLead && (
        <LeadDetail
          lead={selectedLead}
          statusOptions={STATUS_OPTIONS}
          onStatusChange={handleUpdateStatus}
          onAddNote={handleAddNote}
          onUpdateLead={handleUpdateLead}
          onClose={() => setSelectedLead(null)}
          onDelete={() => {
            handleDeleteLead(selectedLead._id);
            setSelectedLead(null);
          }}
        />
      )}
    </div>
  );
}
