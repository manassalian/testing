/**
 * Revenue API Types (Normalized to camelCase)
 *
 * These types represent API responses from the revenue backend.
 * Backend types (snake_case) are in @/services/types/revenue.ts
 * Mappers transform backend responses to these frontend types.
 *
 * Purpose: Serve as the contract between services layer and hooks
 * Consumer: Hooks in @/hooks/revenue/, hooks/queries/
 * Related Frontend Types: @/types/domain/revenue.ts (business logic types)
 */

/**
 * Revenue metrics API response (normalized)
 * Backend: RevenueMetricsResponse (snake_case)
 * Used by: useRevenueMetrics and related hooks
 */
export interface RevenueMetricApiResponse {
  divisionName?: string;
  buId?: string;
  buName?: string;
  productName?: string;
  subProductName?: string;
  productItemName?: string;
  countryCode?: string;
  country?: string;
  customerName?: string;
  customer?: string;
  dateKey?: number;
  quarter?: number;
  totalRevenue?: number;
  totalCustomer?: number;
  totalBu?: number;
  totalProduct?: number;
  totalSubproduct?: number;
  totalProductItem?: number;
  averageRevenue?: number;
  churnStatus?: string;
  churnMonth?: number;
}

/**
 * Subscription revenue item API response
 * Backend: SubscriptionRevenueItem (snake_case)
 * Used by: Revenue timeline and detailed views
 */
export interface SubscriptionRevenueApiResponse {
  month: string; // YYYYMM format
  revenue: number;
  customers: number;
}

/**
 * Paginated revenue data API response
 * Used by: API endpoints returning revenue data lists
 */
export interface PaginatedRevenueResponse<T = any> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}
