require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const leadsRouter = require('./routes/leads');
const leadsJsonRouter = require('./routes/leads-json');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crm-leads';
const USE_JSON_STORE = process.env.USE_JSON_STORE === 'true';

app.use(cors());
app.use(express.json());

// Use JSON file store if MongoDB is disabled or connection fails
function startServer() {
  app.use('/api/leads', USE_JSON_STORE ? leadsJsonRouter : leadsRouter);
  app.get('/api/health', (req, res) => res.json({ ok: true, store: USE_JSON_STORE ? 'json' : 'mongodb' }));

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    if (USE_JSON_STORE) console.log('Using JSON file store (data/leads.json)');
  });
}

if (USE_JSON_STORE) {
  startServer();
} else {
  mongoose
    .connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 })
    .then(() => {
      console.log('MongoDB connected');
      startServer();
    })
    .catch((err) => {
      console.warn('MongoDB not available, using JSON file store (data/leads.json):', err.message);
      app.use('/api/leads', leadsJsonRouter);
      app.get('/api/health', (req, res) => res.json({ ok: true, store: 'json' }));
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    });
}
