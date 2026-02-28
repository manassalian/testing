/**
 * Risk Hook Return Types
 *
 * Interfaces that define what risk-related hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 */

import type { RiskPrediction, RiskBucket, RiskAnalysisSummary } from '../domain/risk';

/**
 * Return type for useRiskPredictions hook
 */
export interface UseRiskPredictionsResult {
  data: RiskPrediction[];
  isLoading: boolean;
  error: Error | null;
  total: number;
  offset: number;
  limit: number;
  refetch: () => void;
}

/**
 * Return type for useRiskBuckets hook
 */
export interface UseRiskBucketsResult {
  data: RiskBucket[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useRiskAnalysis hook
 */
export interface UseRiskAnalysisResult {
  summary: RiskAnalysisSummary | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useHighRiskCustomers hook
 */
export interface UseHighRiskCustomersResult {
  data: Array<{
    customerId: string;
    customerName: string;
    riskScore: number;
    riskCategory: string;
    affectedProduct: string;
  }>;
  isLoading: boolean;
  error: Error | null;
  limit?: number;
}

/**
 * Return type for useRiskTrends hook
 */
export interface UseRiskTrendsResult {
  data: Array<{
    period: string;
    highRiskCount: number;
    mediumRiskCount: number;
    lowRiskCount: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}
