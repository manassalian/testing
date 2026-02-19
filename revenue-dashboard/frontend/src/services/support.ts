/**
 * Support Case Service
 * API functions for support case metrics
 */

import { apiConfig, apiFetch } from './api/client';
import type { CaseStatusFilter, CaseMetricResponse } from './types/support';

export type { CaseStatusFilter, CaseMetricResponse };

/**
 * Fetch support case metrics with level and grouping
 * POST /support_case/metric-report
 */
export async function fetchSupportCaseMetrics(
  level: string,
  metricName?: string | null,
  extraDimensions?: string[],
  filters?: CaseStatusFilter
): Promise<CaseMetricResponse[]> {
  console.log('[fetchSupportCaseMetrics] Called with:', { level, metricName, extraDimensions, filters });
  console.log('[fetchSupportCaseMetrics] useMockData:', apiConfig.useMockData);
  console.log('[fetchSupportCaseMetrics] baseUrl:', apiConfig.baseUrl);

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);
  if (metricName) {
    queryParams.append('metric_name', metricName);
  }
  if (extraDimensions && extraDimensions.length > 0) {
    extraDimensions.forEach(dim => queryParams.append('extra_dimensions', dim));
  }

  const url = `/support_case/metric-report?${queryParams.toString()}`;
  console.log('[fetchSupportCaseMetrics] Calling API:', apiConfig.baseUrl + url);

  return apiFetch<CaseMetricResponse[]>(url, {
    method: 'POST',
    body: filters ? JSON.stringify(filters) : undefined,
  });
}
