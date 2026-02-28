/**
 * Support Hook Return Types
 *
 * Interfaces that define what support-related hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 */

import type { SupportMetrics, SupportStatusBreakdown, SupportTrend } from '../domain/support';

/**
 * Return type for useSupportMetrics hook
 */
export interface UseSupportMetricsResult {
  data: SupportMetrics | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useSupportStatus hook
 */
export interface UseSupportStatusResult {
  data: SupportStatusBreakdown[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useSupportTrend hook
 */
export interface UseSupportTrendResult {
  data: SupportTrend[];
  isLoading: boolean;
  error: Error | null;
  timeRange?: string;
}

/**
 * Return type for useSupportCases hook
 */
export interface UseSupportCasesResult {
  data: Array<{
    caseId: string;
    caseNumber: string;
    status: string;
    priority: string;
    createdDate: string;
  }>;
  isLoading: boolean;
  error: Error | null;
  total: number;
}

/**
 * Return type for useSupportChannelMetrics hook
 */
export interface UseSupportChannelMetricsResult {
  data: Array<{
    channel: string;
    caseCount: number;
    resolutionRate: number;
    averageResolutionTime: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}
