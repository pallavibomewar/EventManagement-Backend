require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const connectDatabase = require('./config/database');
async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
  await connectDatabase();
  const port = Number(process.env.PORT || 4000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`Swagger: http://localhost:${port}/api-docs`));
  const shutdown = () => server.close(async () => { await mongoose.disconnect(); process.exit(0); });
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
  server.on('error', async err => { console.error(err); await mongoose.disconnect(); process.exit(1); });
}
start().catch(err => { console.error('Startup failed:', err.message); process.exit(1); });
