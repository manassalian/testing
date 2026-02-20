/**
 * Risk Analysis Service
 * API functions for Risk Analysis operations
 * 
 * Endpoints:
 * - POST /api/v1/risk-analysis/risk-bucket - Get risk bucket aggregation
 * - POST /api/v1/risk-analysis/risk-predictions/paginated - Get risk predictions with pagination
 */

import { apiFetch } from './api/client';
import type {
  ChurnRiskResponse,
  ChurnRiskFilter,
  RiskPredictionFilterRequest,
  RiskPredictionResponse,
} from './types/api';

/**
 * Get churn risk bucket aggregation
 * 
 * POST /api/v1/risk-analysis/risk-bucket
 * 
 * Returns churn risk bucket aggregation based on dynamic filters.
 * 
 * @param filters - Optional filter criteria
 * @returns Promise<ChurnRiskResponse[]> - Array of risk bucket aggregations
 * 
 * @example
 * ```typescript
 * const buckets = await getRiskBuckets({
 *   Business_Unit: ['Retail', 'SME'],
 *   Risk_Score_Category: ['High', 'Medium'],
 *   Month: [202501, 202512]
 * });
 * ```
 */
export async function getRiskBuckets(
  filters?: ChurnRiskFilter
): Promise<ChurnRiskResponse[]> {
  return apiFetch<ChurnRiskResponse[]>('/api/v1/risk-analysis/risk-bucket', {
    method: 'POST',
    body: JSON.stringify(filters || {}),
  });
}

/**
 * Get risk predictions with pagination
 * 
 * POST /api/v1/risk-analysis/risk-predictions/paginated
 * 
 * Retrieves distinct churn prediction records with optional filters and pagination.
 * Supports multiple filter values per field and returns distinct records.
 * 
 * @param request - Filter request with pagination parameters
 * @returns Promise<RiskPredictionResponse> - Paginated risk predictions
 * 
 * @example
 * ```typescript
 * const predictions = await getRiskPredictions({
 *   business_unit: ['Retail'],
 *   main_product_name: ['Internet'],
 *   offset: 0,
 *   limit: 20
 * });
 * ```
 */
export async function getRiskPredictions(
  request: RiskPredictionFilterRequest
): Promise<RiskPredictionResponse> {
  return apiFetch<RiskPredictionResponse>(
    '/api/v1/risk-analysis/risk-predictions/paginated',
    {
      method: 'POST',
      body: JSON.stringify(request),
    }
  );
}
