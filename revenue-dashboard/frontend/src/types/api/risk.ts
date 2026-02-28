/**
 * Risk Analysis API Types (Normalized to camelCase)
 *
 * These types represent API responses from the risk analysis backend.
 * Backend types (snake_case) are in @/services/types/risk.ts
 * Mappers transform backend responses to these frontend types.
 *
 * Purpose: Serve as the contract between services layer and hooks
 * Consumer: Hooks in @/hooks/risk/, hooks/queries/
 * Related Frontend Types: @/types/domain/risk.ts (business logic types)
 */

/**
 * Risk prediction API response (normalized)
 * Backend: RiskPredictionResponse (snake_case)
 * Used by: useRiskPredictions hook
 */
export interface RiskPredictionApiResponse {
  customerId?: string;
  customerName?: string;
  division?: string;
  businessUnit?: string;
  mainProductName?: string;
  subProductName?: string;
  productItemName?: string;
  countryCode?: string;
  riskScoreCategory?: string;
  riskScore?: number;
  predictionConfidence?: number;
}

/**
 * Risk bucket aggregation API response
 * Backend: RiskBucketResponse (snake_case)
 * Used by: Risk dashboard and aggregation views
 */
export interface RiskBucketApiResponse {
  division?: string;
  businessUnit?: string;
  mainProductName?: string;
  subProductName?: string;
  productItemName?: string;
  riskScoreCategory?: string;
  customerCount: number;
  averageRiskScore?: number;
}

/**
 * Risk analysis wrapper API response
 * Backend: RiskAnalysisResponse (snake_case)
 * Used by: Risk analysis endpoints
 */
export interface RiskAnalysisApiResponse {
  riskLevel: string; // HIGH, MEDIUM, LOW
  riskScore: number;
  affectedCustomers: number;
  trendingUpCount: number;
  stableCount: number;
  improvingCount: number;
}

/**
 * Paginated risk data API response
 * Used by: API endpoints returning risk data lists
 */
export interface PaginatedRiskResponse<T = any> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}
