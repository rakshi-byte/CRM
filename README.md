# Raksha CRM — Lead Management App

A full-stack Lead CRM with React frontend and Express backend.
Works **without MongoDB** using a built-in JSON file store.

---

## Bugs Fixed

| # | File | Bug | Fix |
|---|------|-----|-----|
| 1 | `client/src/components/LeadDetail.jsx` | `toLocaleDateString()` used with `timeStyle` option — **invalid, throws RangeError** | Changed to `toLocaleString()` which supports both `dateStyle` + `timeStyle` |
| 2 | `client/src/components/LeadDetail.jsx` | `toInputDate()` called `new Date(d).toISOString()` on potentially invalid date — **throws RangeError** | Added `isNaN(date.getTime())` guard |
| 3 | `client/src/components/LeadList.jsx` | `formatShortDate()` — no guard for invalid dates | Added `isNaN` guard |
| 4 | `server/store/jsonStore.js` | `addNote(id, text)` — parameter `id` **shadows** the outer `id()` generator function, causing `_id: id()` to call the string param instead of the function — **generates wrong IDs** | Renamed param to `leadId` |
| 5 | `server/store/jsonStore.js` | `update(id, data)` — same shadowing bug | Renamed param to `updateId` |
| 6 | `server/store/jsonStore.js` | `delete(id)` — same shadowing bug | Renamed param to `deleteId` |
| 7 | `server/store/jsonStore.js` | `getById(id)` — same shadowing bug | Renamed param to `findId` |
| 8 | `client/src/App.jsx` | `confirm()` called without `window.` — **fails in strict mode / ESLint** | Changed to `window.confirm()` |

---

## How to Run

### Prerequisites
- Node.js 18+

### Step 1 — Start the Backend
```bash
cd server
npm install
npm run dev
```
Server runs at **http://localhost:5000**

> Uses JSON file store by default (`server/data/leads.json`) — no MongoDB needed.
> To use MongoDB instead, edit `server/.env` and set `USE_JSON_STORE=false`.

### Step 2 — Start the Frontend
```bash
cd client
npm install
npm run dev
```
App opens at **http://localhost:3000**

---

## Project Structure

```
raksha-main/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── App.jsx           # Main app, state, handlers
│       ├── api.js            # fetch() wrappers for all API calls
│       ├── components/
│       │   ├── LeadList.jsx  # Table of leads
│       │   ├── LeadForm.jsx  # Add lead modal
│       │   ├── LeadDetail.jsx # Lead detail + notes modal
│       │   ├── LeadToolbar.jsx # Search / filter / sort / export
│       │   └── Stats.jsx     # Summary cards
│       └── utils/
│           └── exportCSV.js  # CSV export utility
└── server/                  # Express backend
    ├── index.js              # Entry point, MongoDB or JSON fallback
    ├── routes/
    │   ├── leads.js          # MongoDB routes
    │   └── leads-json.js     # JSON file store routes
    ├── store/
    │   └── jsonStore.js      # JSON file-based data store
    └── models/
        └── Lead.js           # Mongoose schema
```

## Features
- Add, edit, delete leads
- Status tracking: New → Contacted → Converted
- Notes & follow-up dates per lead
- Search by name or email
- Filter by status and source
- Sort by date, name, or status
- Export filtered leads to CSV
- Works with or without MongoDB
