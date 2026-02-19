/**
 * Churn Analysis Service
 * API functions for churn analytics
 */

import { apiConfig, apiFetch } from './api/client';
import type { ChurnFilter, ChurnMetricResponse, ChurnTimelineResponse } from './types/churn';

export type { ChurnFilter, ChurnMetricResponse, ChurnTimelineResponse };

/**
 * Fetch churn metrics with dynamic grouping
 * POST /analytics/churn?level={level}
 */
export async function fetchChurnMetrics(
  level: string,
  extraDimensions?: string[],
  filters?: ChurnFilter
): Promise<ChurnMetricResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] Called with:', { level, extraDimensions, filters });
  }

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  const url = `/analytics/churn?${queryParams.toString()}`;

  const requestBody: any = {
    extra_dimensions: extraDimensions || [],
    filters: filters || null,
  };

  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchChurnMetrics] Request body:', requestBody);
  }

  const result = await apiFetch<ChurnMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(requestBody),
  });

  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] ✅ Received:', result.length, 'records');
  }

  return result;
}

/**
 * Fetch monthly churn rate timeline
 * POST /analytics/churn/rate/timeline?level={level}
 */
export async function fetchChurnTimeline(
  level: string,
  filters?: ChurnFilter
): Promise<ChurnTimelineResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] Called with:', { level, filters });
  }

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  const url = `/analytics/churn/rate/timeline?${queryParams.toString()}`;

  const body = filters ? JSON.stringify(filters) : '{}';

  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchChurnTimeline] Body:', body);
  }

  const result = await apiFetch<ChurnTimelineResponse[]>(url, {
    method: 'POST',
    body: body,
  });

  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] ✅ Received:', result.length, 'months');
  }

  return result;
}
