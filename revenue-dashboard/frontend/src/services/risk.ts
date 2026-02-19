/**
 * Risk Analysis Service
 * API functions for risk analysis
 */

import { apiConfig, apiFetch } from './api/client';
import type {
  RiskBucketFilter,
  RiskBucketResponse,
  RiskPredictionFilter,
  RiskPredictionResponse,
} from './types/risk';

export type {
  RiskBucketFilter,
  RiskBucketResponse,
  RiskPredictionFilter,
  RiskPredictionResponse,
};

/**
 * Fetch risk bucket aggregation (High, Medium, Low customer counts)
 * POST /risk-analysis/risk-bucket
 */
export async function fetchRiskBucket(
  filters?: RiskBucketFilter
): Promise<RiskBucketResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] Called with filters:', filters);
  }

  const url = '/risk-analysis/risk-bucket';

  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchRiskBucket] Request body:', filters);
  }

  const result = await apiFetch<RiskBucketResponse[]>(url, {
    method: 'POST',
    body: filters ? JSON.stringify(filters) : '{}',
  });

  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] ✅ Received:', result.length, 'risk buckets');
  }

  return result;
}

/**
 * Fetch paginated risk predictions with filters
 * POST /risk-analysis/risk-predictions/paginated
 */
export async function fetchRiskPredictions(filters: RiskPredictionFilter): Promise<RiskPredictionResponse> {
  console.log('[fetchRiskPredictions] Fetching risk predictions with filters:', filters);

  const response = await apiFetch<RiskPredictionResponse>(
    '/risk-analysis/risk-predictions/paginated',
    {
      method: 'POST',
      body: JSON.stringify(filters)
    }
  );

  console.log('[fetchRiskPredictions] ✅ Received:', response.total, 'total records,', response.items.length, 'items');
  return response;
}
