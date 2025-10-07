const express = require('express');
const prometheus = require('express-prom-bundle');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const logger = require('./utils/logger');
const db = require('./db');
const healthRouter = require('./routes/health');
const config = require('./config');

const app = express();
const swaggerDocument = YAML.load('./swagger.yaml');

// Middleware
app.use(express.json());
app.use(prometheus({
  includeMethod: true,
  includePath: true
}));

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/health', healthRouter);

// Error handling
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
db.connect().then(() => {
  app.listen(config.port, () => {
    logger.info(`Server running on port ${config.port}`);
  });
}).catch(err => {
  logger.error('Failed to connect to database', err);
  process.exit(1);
});