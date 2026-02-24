/**
 * Support Case Service
 * API functions for Support Case operations
 * 
 * Endpoints:
 * - POST /api/v1/support_case/metric-report - Get aggregated case metrics
 */

import { apiFetch } from './api/client';
import type {
  CaseMetricResponse,
  CaseStatusFilter,
} from './types/api';

/**
 * Get aggregated case metrics report
 *
 * POST /api/v1/support_case/metric-report?level={level}&metric_name={metric_name}
 *
 * Generates a case metrics report grouped by the specified aggregation level.
 * Optionally, results can be further categorized by a specific metric name
 * and filtered using request body criteria.
 *
 * @param level - Aggregation level: 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item'
 * @param metricName - Optional metric category: 'status' | 'contact_channel' | 'case_type' | 'opened_yyyymm' | 'resolved_yyyymm'
 * @param filters - Optional filter criteria (request body)
 * @returns Promise<CaseMetricResponse[]> - Array of aggregated case metrics
 *
 * @example
 * ```typescript
 * const metrics = await fetchSupportCaseMetrics(
 *   'bu',
 *   'status',
 *   {
 *     Status: ['Open', 'Resolved'],
 *     Opened_YYYYMM: [202401, 202412]
 *   }
 * );
 * ```
 */
export async function fetchSupportCaseMetrics(
  level: 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item' | 'division',
  metricName?: 'status' | 'contact_channel' | 'case_type' | 'opened_yyyymm' | 'resolved_yyyymm',
  filters?: CaseStatusFilter
): Promise<CaseMetricResponse[]> {
  const params = new URLSearchParams();
  params.append('level', level);
  if (metricName) {
    params.append('metric_name', metricName);
  }

  const url = `/support_case/metric-report?${params.toString()}`;

  const response = await apiFetch<CaseMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(filters || {}),
  });

  return response;
}
