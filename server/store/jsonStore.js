const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE_PATH = path.join(DATA_DIR, 'leads.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function read() {
  ensureDir();
  if (!fs.existsSync(FILE_PATH)) return [];
  try {
    const raw = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function write(leads) {
  ensureDir();
  fs.writeFileSync(FILE_PATH, JSON.stringify(leads, null, 2), 'utf8');
}

function id() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

const leadDefaults = {
  source: 'Website',
  status: 'new',
  notes: [],
  followUpDate: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

function toLead(data) {
  const created = data.createdAt ? new Date(data.createdAt) : new Date();
  const updated = data.updatedAt ? new Date(data.updatedAt) : new Date();
  return {
    _id: data._id,
    name: data.name,
    email: data.email,
    source: data.source || leadDefaults.source,
    status: data.status || leadDefaults.status,
    notes: (data.notes || []).map((n) => ({
      _id: n._id || id(),
      text: n.text,
      createdAt: n.createdAt ? new Date(n.createdAt) : new Date(),
    })),
    followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
    createdAt: created,
    updatedAt: updated,
  };
}

module.exports = {
  getAll() {
    const leads = read().map(toLead);
    return leads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getById(findId) {
    const leads = read();
    const raw = leads.find((l) => l._id === findId);
    return raw ? toLead(raw) : null;
  },

  create(data) {
    const leads = read();
    const now = new Date();
    const lead = {
      _id: id(),
      name: data.name,
      email: data.email,
      source: data.source || leadDefaults.source,
      status: data.status || leadDefaults.status,
    notes: [],
    followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
    createdAt: now,
    updatedAt: now,
  };
    leads.push(lead);
    write(leads);
    return toLead(lead);
  },

  update(updateId, data) {
    const leads = read();
    const idx = leads.findIndex((l) => l._id === updateId);
    if (idx === -1) return null;
    const updated = {
      ...leads[idx],
      ...data,
      _id: leads[idx]._id,
      notes: leads[idx].notes,
      createdAt: leads[idx].createdAt,
      updatedAt: new Date(),
    };
    leads[idx] = updated;
    write(leads);
    return toLead(updated);
  },

  addNote(leadId, text) {
    const leads = read();
    const idx = leads.findIndex((l) => l._id === leadId);
    if (idx === -1) return null;
    const note = {
      _id: id(),
      text,
      createdAt: new Date(),
    };
    leads[idx].notes = leads[idx].notes || [];
    leads[idx].notes.push(note);
    leads[idx].updatedAt = new Date();
    write(leads);
    return toLead(leads[idx]);
  },

  delete(deleteId) {
    const leads = read();
    const idx = leads.findIndex((l) => l._id === deleteId);
    if (idx === -1) return null;
    const removed = leads.splice(idx, 1)[0];
    write(leads);
    return removed;
  },
};
