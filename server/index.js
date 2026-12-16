require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use('/api', apiRoutes);

// Serve production React build when present
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ ok: false, error: 'API endpoint not found' });
    }
    return res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`TM Kanoon server running at http://localhost:${PORT}`);
  });
});

