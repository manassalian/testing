/**
 * Dashboard Service
 * Business logic for dashboard operations
 *
 * Currently using star schema mock data (dimensions + facts)
 * TODO: Replace with actual database queries
 */

import type {
  BusinessUnit,
  Product,
  Customer,
  DashboardMetrics,
  SearchResult
} from '@/types';

import {
  getBusinessUnits as getBusinessUnitsFromTransformer,
  getBusinessUnitById as getBusinessUnitByIdFromTransformer,
  getProductsByBU,
  getCustomersByProduct as getCustomersByProductFromTransformer,
  getCustomerById as getCustomerByIdFromTransformer,
  getDashboardMetrics as getDashboardMetricsFromTransformer,
  searchAll as searchAllFromTransformer,
} from '@/mocks/data/transformers';

/**
 * Fetch all business units
 */
export async function getBusinessUnits(): Promise<BusinessUnit[]> {
  // TODO: Query database
  // Example: SELECT * FROM business_units

  // Using star schema transformers for now
  return getBusinessUnitsFromTransformer();
}

/**
 * Fetch a single business unit by ID
 */
export async function getBusinessUnitById(buId: string): Promise<BusinessUnit | null> {
  // TODO: Query database
  // Example: SELECT * FROM business_units WHERE id = $1

  return getBusinessUnitByIdFromTransformer(buId);
}

/**
 * Fetch products by business unit ID
 */
export async function getProductsByBusinessUnit(buId: string): Promise<Product[]> {
  // TODO: Query database
  // Example: SELECT * FROM products WHERE business_unit_id = $1

  return getProductsByBU(buId);
}

/**
 * Fetch customers by product ID
 */
export async function getCustomersByProduct(productId: string): Promise<Customer[]> {
  // TODO: Query database
  // Example: SELECT * FROM customers WHERE product_id = $1

  return getCustomersByProductFromTransformer(productId);
}

/**
 * Fetch customer by ID
 */
export async function getCustomerById(customerId: string): Promise<Customer | null> {
  // TODO: Query database
  // Example: SELECT * FROM customers WHERE id = $1

  return getCustomerByIdFromTransformer(customerId);
}

/**
 * Calculate dashboard metrics
 */
export async function getDashboardMetrics(buId?: string): Promise<DashboardMetrics> {
  // TODO: Query database and calculate
  // Example: SELECT SUM(revenue), COUNT(*), AVG(churn_rate) FROM business_units

  const metrics = getDashboardMetricsFromTransformer(buId);
  const bus = buId ? [await getBusinessUnitById(buId)].filter(Boolean) as BusinessUnit[] : await getBusinessUnits();

  return {
    totalRevenue: metrics.totalRevenue,
    totalCustomers: metrics.totalCustomers,
    avgChurnRate: metrics.averageChurnRate,
    avgHealthScore: bus.reduce((sum, bu) => sum + bu.healthScore, 0) / Math.max(bus.length, 1),
    revenueGrowth: 12.5,
    customerGrowth: 8.3,
  };
}

/**
 * Search across entities
 */
export async function searchAll(query: string): Promise<SearchResult[]> {
  // TODO: Implement full-text search in database
  // Example: SELECT * FROM entities WHERE name ILIKE $1

  const transformerResults = searchAllFromTransformer(query);

  // Convert transformer SearchResult format to API SearchResult format
  return transformerResults.map(result => ({
    type: result.type === 'business-unit' ? 'bu' as const : result.type as 'product' | 'customer',
    id: result.id,
    name: result.name,
    relevance: result.type === 'business-unit' ? 1.0 : result.type === 'product' ? 0.8 : 0.6,
  })).slice(0, 10);
}
