/**
 * Dashboard API Service
 *
 * This service provides a unified interface for fetching dashboard data.
 * It automatically uses mock data when USE_MOCK_DATA is true,
 * and can be switched to real APIs by changing the environment variable.
 */

import { apiConfig, simulateDelay, apiFetch } from './client';
import {
  getBusinessUnits,
  getBusinessUnitById,
  getProductsByBU,
  getProductById,
  getCustomersByProduct,
  getCustomerById,
  getDashboardMetrics,
  searchAll as searchAllEntities,
  type BusinessUnit,
  type Product,
  type Customer,
  type DashboardMetrics as TransformerMetrics,
} from '@/mocks/data/transformers';

/**
 * Fetch all business units
 */
export async function fetchBusinessUnits(): Promise<BusinessUnit[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getBusinessUnits();
  }

  return apiFetch<BusinessUnit[]>('/business-units');
}

/**
 * Fetch a single business unit by ID
 */
export async function fetchBusinessUnit(buId: string): Promise<BusinessUnit | null> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getBusinessUnitById(buId);
  }

  return apiFetch<BusinessUnit>(`/business-units/${buId}`);
}

/**
 * Fetch all products for a business unit
 */
export async function fetchProductsByBusinessUnit(buId: string): Promise<Product[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getProductsByBU(buId);
  }

  return apiFetch<Product[]>(`/business-units/${buId}/products`);
}

/**
 * Fetch a single product by ID
 */
export async function fetchProduct(productId: string): Promise<Product | null> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getProductById(productId);
  }

  return apiFetch<Product>(`/products/${productId}`);
}

/**
 * Fetch customers for a product
 */
export async function fetchCustomersByProduct(productId: string): Promise<Customer[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getCustomersByProduct(productId);
  }

  return apiFetch<Customer[]>(`/products/${productId}/customers`);
}

/**
 * Fetch a single customer by ID
 */
export async function fetchCustomer(customerId: string): Promise<Customer | null> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getCustomerById(customerId);
  }

  return apiFetch<Customer>(`/customers/${customerId}`);
}

/**
 * Fetch dashboard metrics (KPIs)
 */
export interface DashboardMetrics {
  totalRevenue: number;
  totalCustomers: number;
  avgChurnRate: number;
  avgHealthScore: number;
  revenueGrowth: number;
  customerGrowth: number;
}

export async function fetchDashboardMetrics(buId?: string): Promise<DashboardMetrics> {
  if (apiConfig.useMockData) {
    await simulateDelay();

    const metrics = getDashboardMetrics(buId);
    const bus = buId ? [getBusinessUnitById(buId)].filter(Boolean) : getBusinessUnits();

    return {
      totalRevenue: metrics.totalRevenue,
      totalCustomers: metrics.totalCustomers,
      avgChurnRate: metrics.averageChurnRate,
      avgHealthScore: bus.reduce((sum, bu) => sum + (bu?.healthScore || 0), 0) / Math.max(bus.length, 1),
      revenueGrowth: 12.5, // Mock growth rate
      customerGrowth: 8.3, // Mock growth rate
    };
  }

  const endpoint = buId ? `/metrics?buId=${buId}` : '/metrics';
  return apiFetch<DashboardMetrics>(endpoint);
}

/**
 * Analytical Data Types
 */
export interface ChurnMetric {
  Churned_Count: number;
  Churn_Rate: number;
  Total_Customers: number;
  [key: string]: any; // Allows for dynamic dimensions
}

export interface RevenueMetric {
  bu_id?: string;
  bu_name?: string;
  product_name?: string;
  sub_product_name?: string;
  total_revenue?: number;
  total_customer?: number;
  date_key?: number;
  [key: string]: any;
}

/**
 * Fetch Churn Metrics
 */
export async function fetchChurnMetrics(params: {
  level: string;
  extra_dimensions?: string[];
  filters?: any;
}): Promise<ChurnMetric[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    // Return empty array for now or mock data if we had it
    return [];
  }

  return apiFetch<ChurnMetric[]>(`/analytics/churn?level=${params.level}`, {
    method: 'POST',
    body: JSON.stringify({
      extra_dimensions: params.extra_dimensions || [],
      filters: params.filters || {}
    }),
  });
}

/**
 * Fetch Revenue Metrics
 */
export async function fetchRevenueMetrics(params: {
  level: string;
  extra_dimensions?: string[];
  extra_metrics?: string[];
  filters?: any;
}): Promise<RevenueMetric[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return [];
  }

  const queryParams = new URLSearchParams({
    level: params.level,
    ...(params.extra_dimensions?.map(d => (['extra_dimensions', d])) || []),
    ...(params.extra_metrics?.map(m => (['extra_metrics', m])) || []),
  }).toString();

  return apiFetch<RevenueMetric[]>(`/subscription_revenue/metrics?${queryParams}`, {
    method: 'POST',
    body: JSON.stringify(params.filters || {})
  });
}

/**
 * Fetch Support Case Metrics
 */
export async function fetchSupportMetrics(params: {
  level: string;
  metric_name?: string;
  filters?: any;
}): Promise<any[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return [];
  }

  const queryParams = new URLSearchParams({
    level: params.level,
    ...(params.metric_name ? { metric_name: params.metric_name } : {}),
  }).toString();

  return apiFetch<any[]>(`/support_case/metric-report?${queryParams}`, {
    method: 'POST',
    body: JSON.stringify(params.filters || {})
  });
}

/**
 * Search across all entities
 */
export interface SearchResult {
  type: 'bu' | 'product' | 'customer';
  id: string;
  name: string;
  relevance: number;
}

export async function searchAll(query: string): Promise<SearchResult[]> {
  if (apiConfig.useMockData) {
    await simulateDelay(200);

    const transformerResults = searchAllEntities(query);

    // Convert transformer SearchResult format to API SearchResult format
    return transformerResults.map(result => ({
      type: result.type === 'business-unit' ? 'bu' as const : result.type as 'product' | 'customer',
      id: result.id,
      name: result.name,
      relevance: result.type === 'business-unit' ? 1.0 : result.type === 'product' ? 0.8 : 0.6,
    })).slice(0, 10);
  }

  return apiFetch<SearchResult[]>(`/search?q=${encodeURIComponent(query)}`);
}
