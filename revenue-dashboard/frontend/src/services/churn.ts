/**
 * Churn Analysis Service
 * API functions for Churn Analysis operations
 * 
 * Endpoints:
 * - POST /api/v1/analytics/churn - Get churn metrics
 * - POST /api/v1/analytics/churn/rate/timeline - Get churn rate timeline
 */

import { apiFetch } from './api/client';
import type {
  ChurnMetricResponse,
  ChurnRequest,
  ChurnFilter,
} from './types/api';

/**
 * Get churn metrics aggregated by level
 * 
 * POST /api/v1/analytics/churn?level={level}
 * 
 * Computes churn statistics for customers, allowing dynamic aggregation and filtering.
 * 
 * @param level - Aggregation level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'
 * @param request - Optional request body with extra_dimensions and filters
 * @returns Promise<ChurnMetricResponse[]> - Array of churn metrics
 * 
 * @example
 * ```typescript
 * const metrics = await getChurnMetrics('bu', {
 *   extra_dimensions: ['country_code'],
 *   filters: {
 *     Business_Unit: ['BU001'],
 *     Month: [202401, 202412]
 *   }
 * });
 * ```
 */
export async function getChurnMetrics(
  level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item',
  request?: ChurnRequest
): Promise<ChurnMetricResponse[]> {
  const url = `/api/v1/analytics/churn?level=${level}`;

  return apiFetch<ChurnMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(request || {}),
  });
}

/**
 * Get churn rate timeline
 * 
 * POST /api/v1/analytics/churn/rate/timeline?level={level}
 * 
 * Returns a chronological view of churn rates, optionally filtered by various attributes.
 * 
 * @param level - Aggregation level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'
 * @param filters - Optional filter criteria
 * @returns Promise<any> - Chronological churn rate data
 * 
 * @example
 * ```typescript
 * const timeline = await getChurnRateTimeline('bu', {
 *   Business_Unit: ['BU001'],
 *   Month: [202401, 202412]
 * });
 * ```
 */
export async function getChurnRateTimeline(
  level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item',
  filters?: ChurnFilter
): Promise<any> {
  const url = `/api/v1/analytics/churn/rate/timeline?level=${level}`;

  return apiFetch<any>(url, {
    method: 'POST',
    body: JSON.stringify(filters || {}),
  });
}
