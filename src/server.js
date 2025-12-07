require('dotenv').config();
const express = require('express');
const webhookHandler = require('./webhookHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'volley-stripe-example' });
});

// Webhook endpoint
app.use('/', webhookHandler);

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Webhook endpoint: http://localhost:${PORT}/webhooks/stripe`);
  console.log(`\n💡 Forward webhooks with:`);
  console.log(`   volley listen --source YOUR_INGESTION_ID --forward-to http://localhost:${PORT}/webhooks/stripe`);
});

module.exports = app;

