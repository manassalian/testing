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
import type { ChurnTimelineResponse } from './types/churn';

/**
 * Get churn metrics aggregated by level
 * 
 * POST /api/v1/analytics/churn?level={level}
 * 
 * Computes churn statistics for customers, allowing dynamic aggregation and filtering.
 * 
 * @param level - Aggregation level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'
 * @param request - Optional request body with extra_dimensions and filters
 * @returns Promise<ChurnMetricResponse[]> - Array of churn metrics
 *
 * @example
 * ```typescript
 * const metrics = await fetchChurnMetrics('division', {
 *   extra_dimensions: ['country_code'],
 *   filters: {
 *     Division: ['Construction, Property & Infrastructure'],
 *     Churn_Month: [202401, 202412]
 *   }
 * });
 * ```
 */
export async function fetchChurnMetrics(
  level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item',
  request?: ChurnRequest
): Promise<ChurnMetricResponse[]> {
  const url = `/analytics/churn?level=${level}`;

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
 * ⚠️ IMPORTANT: Timeline API requires BOTH 'Month' AND 'Churn_Month' parameters
 *
 * @param level - Aggregation level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'
 * @param filters - Filter criteria with Month and Churn_Month (both required)
 * @returns Promise<any> - Chronological churn rate data
 *
 * @example
 * ```typescript
 * const timeline = await fetchChurnTimeline('business_unit', {
 *   Month: [202507, 202512],
 *   Churn_Month: [202507, 202512],
 *   Business_Unit: ['EG Construction']
 * });
 * ```
 */
export async function fetchChurnTimeline(
  level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item',
  filters?: ChurnFilter
): Promise<ChurnTimelineResponse[]> {
  const url = `/analytics/churn/rate/timeline?level=${level}`;

  return apiFetch<ChurnTimelineResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(filters || {}),
  });
}
