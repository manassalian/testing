/**
 * Routes Index
 * Central routing configuration
 */

import { Router } from 'express';
import dashboardRoutes from './dashboard';

const router = Router();

// Mount route modules
router.use('/', dashboardRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'revenue-dashboard-api'
  });
});

export default router;
