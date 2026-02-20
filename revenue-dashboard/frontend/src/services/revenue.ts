/**
 * Revenue Service
 * API functions for Subscription Revenue operations
 * 
 * Endpoints:
 * - POST /api/v1/subscription_revenue/metrics - Get aggregated revenue metrics
 */

import { apiFetch } from './api/client';
import type {
  RevenueMetricResponse,
  SubscriptionRevenueFilter,
} from './types/api';

/**
 * Get aggregated subscription revenue metrics
 * 
 * POST /api/v1/subscription_revenue/metrics?level={level}&extra_dimensions={...}&extra_metrics={...}
 * 
 * Calculates subscription revenue metrics grouped by the specified aggregation level,
 * with optional additional dimensions, metrics, and filtering criteria.
 * 
 * @param level - Aggregation level: 'overall' | 'bu' | 'product' | 'sub_product' | 'product_item'
 * @param extraDimensions - Additional fields to segment results: 'month' | 'quarter' | 'country' | 'product_item'
 * @param extraMetrics - Additional metrics to include: 'total_revenue' | 'total_customer' | 'total_product' | etc.
 * @param filters - Optional filter criteria (request body)
 * @returns Promise<RevenueMetricResponse[]> - Array of aggregated revenue metrics
 * 
 * @example
 * ```typescript
 * const metrics = await fetchRevenueMetrics(
 *   'bu',
 *   ['month', 'country'],
 *   ['total_revenue', 'average_revenue'],
 *   {
 *     date_key: [202401, 202412],
 *     bu_id: ['BU001']
 *   }
 * );
 * ```
 */
export async function fetchRevenueMetrics(
  level: 'overall' | 'division' | 'bu' | 'product' | 'sub_product' | 'product_item',
  extraDimensions: string[] = [],
  extraMetrics: string[] = [],
  filters?: SubscriptionRevenueFilter
): Promise<RevenueMetricResponse[]> {
  // Build query parameters
  const params = new URLSearchParams();
  params.append('level', level);
  extraDimensions.forEach(dim => params.append('extra_dimensions', dim));
  extraMetrics.forEach(metric => params.append('extra_metrics', metric));

  const url = `/subscription_revenue/metrics?${params.toString()}`;

  return apiFetch<RevenueMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(filters || {}),
  });
}
