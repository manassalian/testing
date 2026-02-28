/**
 * Churn API Types (Normalized to camelCase)
 *
 * These types represent API responses from the churn analysis backend.
 * Backend types (snake_case) are in @/services/types/churn.ts
 * Mappers transform backend responses to these frontend types.
 *
 * Purpose: Serve as the contract between services layer and hooks
 * Consumer: Hooks in @/hooks/churn/, hooks/queries/
 * Related Frontend Types: @/types/domain/churn.ts (business logic types)
 */

/**
 * Churn metric API response (normalized)
 * Backend: ChurnMetricResponse (snake_case)
 * Maps to: ChurnRateMetrics (domain) for components
 */
export interface ChurnMetricApiResponse {
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
  churnRatePercent: number;
}

/**
 * Churn timeline API response (normalized)
 * Backend: ChurnTimelineResponse (snake_case)
 * Used by: useChurnTimeline hook
 */
export interface ChurnTimelineApiResponse {
  month: number; // YYYYMM format
  churnedCustomers: number;
  totalCustomers: number;
  churnRatePercent: number;
}

/**
 * Paginated churn data API response
 * Used by: API endpoints returning churn data lists
 */
export interface PaginatedChurnResponse<T = any> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}
