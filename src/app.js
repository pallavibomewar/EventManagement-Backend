require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swagger = require('./docs/openapi');

const eventRoutes = require('./routes/event.routes');
const authRoutes = require('./routes/authRoutes');

const errorHandler = require('./middleware/error');

const app = express();

app.disable('x-powered-by');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      upgradeInsecureRequests: null
    }
  }
}));

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}));

app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => res.redirect('/api-docs'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api-docs.json', (req, res) => res.json(swagger));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swagger));

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.use(errorHandler);

module.exports = app;
