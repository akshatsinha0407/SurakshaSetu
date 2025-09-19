const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Disable caching for Replit environment
app.use((req, res, next) => {
  res.header('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.header('Pragma', 'no-cache');
  res.header('Expires', '0');
  next();
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html for all routes (SPA behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SurakshaSetu Safety Platform running on http://0.0.0.0:${PORT}`);
  console.log('Platform initialized successfully!');
  console.log('Features available:');
  console.log('- Safety Observations & Reporting');
  console.log('- CAPA Management');
  console.log('- Safety Metrics Dashboard');
  console.log('- Lost Time Injury Tracking');
});