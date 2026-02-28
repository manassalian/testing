/**
 * Support Case Domain Types
 *
 * Frontend business logic types for support analytics (camelCase)
 * Backend API types: @/services/types/support.ts (snake_case)
 * API-normalized types: @/types/api/support.ts
 *
 * Purpose: Domain-specific type transformations and business logic
 * Usage: Components and hooks for support case analysis features
 */

/**
 * Support case detail for analysis
 */
export interface SupportCase {
  caseId: string;
  caseNumber: string;
  status: 'OPEN' | 'RESOLVED' | 'PENDING' | 'CLOSED';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  createdDate: string; // ISO date
  resolvedDate?: string; // ISO date
  resolutionTimeMs?: number; // milliseconds
  description: string;
  contactChannel: 'EMAIL' | 'PHONE' | 'CHAT' | 'TICKET';
  assignedTo?: string;
  relatedProducts: string[];
  division?: string;
  businessUnit?: string;
  customer?: string;
}

/**
 * Support case metrics aggregated by dimension
 */
export interface SupportMetrics {
  totalCases: number;
  resolvedCases: number;
  openCases: number;
  pendingCases: number;
  averageResolutionTimeMs: number;
  resolutionRatePercent: number; // Resolved / Total
  firstContactResolutionPercent?: number;
  customerSatisfactionScore?: number;
}

/**
 * Support case breakdown by status
 */
export interface SupportStatusBreakdown {
  status: string;
  caseCount: number;
  percentage: number;
  averageResolutionTimeMs: number;
}

/**
 * Support case breakdown by channel
 */
export interface SupportChannelBreakdown {
  channel: 'EMAIL' | 'PHONE' | 'CHAT' | 'TICKET';
  caseCount: number;
  percentage: number;
  averageResolutionTimeMs: number;
  resolutionRatePercent: number;
}

/**
 * Support trend over time
 */
export interface SupportTrend {
  period: string; // YYYYMM format or date range
  newCases: number;
  resolvedCases: number;
  backlog: number; // Open + Pending
  averageResolutionTimeMs: number;
  resolutionRatePercent: number;
}

/**
 * Support case summary for a scope
 */
export interface SupportSummary {
  totalCases: number;
  backlogCases: number; // Open + Pending
  resolutionRatePercent: number;
  averageResolutionTimeDays: number;
  topIssues: SupportIssue[];
  healthStatus: 'HEALTHY' | 'ATTENTION_NEEDED' | 'CRITICAL';
}

/**
 * Top issue identified in support cases
 */
export interface SupportIssue {
  issueType: string;
  frequency: number;
  percentage: number;
  averageResolutionTimeMs: number;
}
