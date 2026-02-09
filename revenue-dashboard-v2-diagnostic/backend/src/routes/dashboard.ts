/**
 * Dashboard Routes
 * API endpoints for dashboard data
 */

import { Router } from 'express';
import * as dashboardController from '@/controllers/dashboardController';

const router = Router();

// Business Units
router.get('/business-units', dashboardController.getBusinessUnits);
router.get('/business-units/:buId', dashboardController.getBusinessUnit);
router.get('/business-units/:buId/products', dashboardController.getProducts);

// Products
// (products by BU are handled above)

// Customers
router.get('/products/:productId/customers', dashboardController.getCustomers);
router.get('/customers/:customerId', dashboardController.getCustomer);

// Metrics
router.get('/metrics', dashboardController.getMetrics);

// Search
router.get('/search', dashboardController.search);

export default router;
