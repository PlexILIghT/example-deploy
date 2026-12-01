const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/hello', (_req, res) => {
  res.json({
    message: 'Hello from backend',
    host: os.hostname(),
    time: new Date().toISOString(),
  });
});

app.listen(PORT, '0.0.0.0', () => console.log(`backend listening on :${PORT}`));