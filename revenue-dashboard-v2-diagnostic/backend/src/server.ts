/**
 * Express Server
 * Main application entry point
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging (dev mode)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// API Routes
app.use('/api', routes);

// Error Handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║  Revenue Dashboard API Server                         ║
║  Status: Running                                      ║
║  Port: ${PORT}                                           ║
║  Environment: ${process.env.NODE_ENV || 'development'}  ║
║  URL: http://localhost:${PORT}                          ║
╚═══════════════════════════════════════════════════════╝
  `);

  console.log('Available endpoints:');
  console.log('  GET  /api/health');
  console.log('  GET  /api/business-units');
  console.log('  GET  /api/business-units/:buId');
  console.log('  GET  /api/business-units/:buId/products');
  console.log('  GET  /api/products/:productId/customers');
  console.log('  GET  /api/customers/:customerId');
  console.log('  GET  /api/metrics');
  console.log('  GET  /api/search?q=query');
  console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

export default app;
