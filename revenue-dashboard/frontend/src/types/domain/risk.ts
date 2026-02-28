/**
 * Risk Analysis Domain Types
 *
 * Frontend business logic types for risk analytics (camelCase)
 * Backend API types: @/services/types/risk.ts (snake_case)
 * API-normalized types: @/types/api/risk.ts
 *
 * Purpose: Domain-specific type transformations and business logic
 * Usage: Components and hooks for risk analysis features
 */

/**
 * Risk prediction for a customer
 * Represents the transformed business logic for customer risk assessment
 */
export interface RiskPrediction {
  customerId: string;
  customerName: string;
  division: string;
  businessUnit: string;
  mainProductName: string;
  subProductName?: string;
  productItemName?: string;
  countryCode: string;
  riskScoreCategory: 'HIGH' | 'MEDIUM' | 'LOW'; // Categorical risk
  riskScore: number; // Numerical score 0-100
  predictionConfidence: number; // Confidence percentage 0-100
  riskFactors?: RiskFactor[]; // Contributing factors
  lastUpdated?: string; // ISO date
}

/**
 * Risk factor contributing to overall risk score
 */
export interface RiskFactor {
  factorName: string;
  factorValue: number; // 0-100 contribution score
  description?: string;
}

/**
 * Risk bucket aggregation (summary statistics)
 * Used for aggregate risk views and dashboards
 */
export interface RiskBucket {
  division?: string;
  businessUnit?: string;
  mainProductName?: string;
  subProductName?: string;
  productItemName?: string;
  riskScoreCategory: string; // HIGH, MEDIUM, LOW
  customerCount: number;
  averageRiskScore: number;
  percentageOfTotal: number;
}

/**
 * Risk trend analysis
 * Shows how risk metrics change over time
 */
export interface RiskTrend {
  period: string; // YYYYMM format or date range
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  totalCustomers: number;
  averageRiskScore: number;
}

/**
 * Risk analysis summary
 * Top-level risk metrics for a scope (portfolio, division, BU, etc)
 */
export interface RiskAnalysisSummary {
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  riskScore: number; // Overall risk score 0-100
  affectedCustomers: number;
  trendingUpCount: number; // Customers with increasing risk
  stableCount: number; // Customers with stable risk
  improvingCount: number; // Customers with decreasing risk
  changePercent: number; // Month-over-month change percentage
}
