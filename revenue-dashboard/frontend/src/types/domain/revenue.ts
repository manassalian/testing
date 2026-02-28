/**
 * Revenue Domain Types
 *
 * Frontend business logic types for revenue analytics (camelCase)
 * Backend API types: @/services/types/revenue.ts (snake_case)
 * API-normalized types: @/types/api/revenue.ts
 *
 * Purpose: Domain-specific type transformations and business logic
 * Usage: Components and hooks for revenue analysis features
 */

/**
 * Monthly revenue data point for timeline charts
 */
export interface MonthlyRevenueDataPoint {
    month: string;  // YYYYMM format (e.g., "202601")
    revenue: number;
    formattedMonth?: string;  // Optional formatted display (e.g., "Jan 2026")
}

/**
 * Revenue metrics breakdown by dimension
 */
export interface RevenueMetrics {
    totalRevenue: number;
    totalCustomers: number;
    averageRevenuePerCustomer: number;
    quarterlyBreakdown?: QuarterlyRevenue[];
}

/**
 * Quarterly revenue aggregation
 */
export interface QuarterlyRevenue {
    quarter: number;
    revenue: number;
    customers: number;
}
