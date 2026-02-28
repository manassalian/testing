/**
 * Customer Domain Types
 *
 * Frontend business logic types for customer analytics (camelCase)
 * Backend API types: @/services/types/api.ts for Customer (snake_case)
 *
 * Purpose: Customer-specific domain logic and analysis types
 * Usage: Components and hooks for customer analysis and drill-down
 */

/**
 * Customer record for analysis
 */
export interface Customer {
  customerId: string;
  customerKey: string;
  customerName: string;
  customer?: string; // Alternate customer identifier
  country: string;
  countryCode: string;
  division: string;
  businessUnit: string;
  mainProduct: string;
  subProduct?: string;
  productItem?: string;
  isActive: boolean;
}

/**
 * Customer segment for analysis
 */
export interface CustomerSegment {
  segmentId: string;
  segmentName: string;
  customerCount: number;
  totalRevenue: number;
  averageRevenue: number;
  churnRate: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

/**
 * Customer cohort (customers with similar characteristics)
 */
export interface CustomerCohort {
  cohortName: string;
  cohortDate: string; // When customers entered this cohort
  customerCount: number;
  customerLostCount: number; // Churned customers
  retentionRate: number; // Percentage still active
  totalRevenue: number;
  lifetimeValue: number;
}

/**
 * Customer lifetime value analysis
 */
export interface CustomerLifetimeValue {
  customerId: string;
  customerName: string;
  totalHistoricalRevenue: number;
  projectedFutureRevenue: number;
  estimatedLTV: number; // Historical + Projected
  churnProbability: number; // 0-1 scale
  valueSegment: 'VIP' | 'HIGH_VALUE' | 'MEDIUM_VALUE' | 'LOW_VALUE';
}

/**
 * Customer activity timeline
 */
export interface CustomerActivity {
  date: string; // ISO date
  eventType: 'SIGNUP' | 'PURCHASE' | 'UPGRADE' | 'DOWNGRADE' | 'RENEWAL' | 'CHURN';
  revenue?: number;
  notes?: string;
}

/**
 * Customer health score
 * Composite metric combining revenue, engagement, and risk
 */
export interface CustomerHealthScore {
  customerId: string;
  customerName: string;
  overallScore: number; // 0-100
  revenueScore: number; // Based on spending
  engagementScore: number; // Based on usage
  riskScore: number; // Churn probability
  lastCalculated: string; // ISO date
  recommendations: string[];
}

/**
 * Customer competitor threat assessment
 */
export interface CompetitorThreat {
  competitorName: string;
  threatLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  customers: string[];
  customerCount: number;
  estimatedRevenueLoss: number;
  lastObserved: string; // ISO date
}

/**
 * Customer top issues/concerns
 */
export interface CustomerIssue {
  issueId: string;
  issueType: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  dateReported: string; // ISO date
  resolutionStatus: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  relatedProducts: string[];
}
