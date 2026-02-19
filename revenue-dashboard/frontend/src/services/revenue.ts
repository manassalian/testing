/**
 * Subscription Revenue Service
 * API functions for revenue metrics
 */

import { apiConfig, apiFetch } from './api/client';
import type { RevenueMetricsRequest, RevenueMetricsResponse } from './types/revenue';

export type { RevenueMetricsRequest, RevenueMetricsResponse };

/**
 * Fetch subscription revenue metrics
 * POST /subscription_revenue/metrics?level={level}
 */
export async function fetchRevenueMetrics(
  level: string,
  extraDimensions?: string[],
  extraMetrics?: string[],
  filters?: RevenueMetricsRequest
): Promise<RevenueMetricsResponse[]> {
  console.log('[fetchRevenueMetrics] Called with:', { level, extraDimensions, extraMetrics, filters });

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  if (extraDimensions && extraDimensions.length > 0) {
    extraDimensions.forEach(dim => queryParams.append('extra_dimensions', dim));
  }

  if (extraMetrics && extraMetrics.length > 0) {
    extraMetrics.forEach(metric => queryParams.append('extra_metrics', metric));
  }

  const url = `/subscription_revenue/metrics?${queryParams.toString()}`;
  const body = filters ? JSON.stringify(filters) : '{}';

  console.log('[fetchRevenueMetrics] 📡 API Call Details:');
  console.log('  URL:', apiConfig.baseUrl + url);
  console.log('  Method: POST');
  console.log('  Body:', body);
  console.log('  Filters:', filters);

  const result = await apiFetch<RevenueMetricsResponse[]>(url, {
    method: 'POST',
    body: body,
  });

  console.log('[fetchRevenueMetrics] ✅ Received:', result.length, 'items');
  if (result.length === 0) {
    console.warn('[fetchRevenueMetrics] ⚠️ WARNING: API returned empty array!');
    console.warn('  This could mean:');
    console.warn('  1. Database has no data for level:', level);
    console.warn('  2. Filters are excluding all results:', filters);
    console.warn('  3. Backend query returned no rows');
  }

  return result;
}
