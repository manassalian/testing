/**
 * Date Range Utilities
 *
 * Helper functions for date range filtering across APIs
 * Backend expects 2-element arrays for SQL BETWEEN queries
 */

import { DateRange } from '@/store/dateRangeStore';

/**
 * Check if date range is initialized
 */
export function isDateRangeValid(dateRange: DateRange): boolean {
  return dateRange.startMonth !== null && dateRange.endMonth !== null;
}

/**
 * Convert to Revenue API filter format
 * Backend expects: { date_key: [start, end] } for SQL BETWEEN
 * Example: { date_key: [202408, 202501] }
 *
 * Backend implementation: subscription_revenue.py lines 91-96
 * if isinstance(value, list) and len(value) == 2 and col_name == 'date_key':
 *     conditions.append(column_attr.between(value[0], value[1]))
 */
export function toRevenueFilter(dateRange: DateRange) {
  if (!dateRange.startMonth || !dateRange.endMonth) return {};
  return { date_key: [dateRange.startMonth, dateRange.endMonth] };
}

/**
 * Convert to Support API filter format
 * Backend expects: { Opened_YYYYMM: [start, end] } for SQL BETWEEN
 * Example: { Opened_YYYYMM: [202408, 202501] }
 *
 * Backend implementation: support_case.py lines 98-103
 * if isinstance(value, list) and len(value) == 2 and col_name in ["Opened_YYYYMM", "Resolved_YYYYMM"]:
 *     conditions.append(column_attr.between(value[0], value[1]))
 */
export function toSupportFilter(dateRange: DateRange) {
  if (!dateRange.startMonth || !dateRange.endMonth) return {};
  return { Opened_YYYYMM: [dateRange.startMonth, dateRange.endMonth] };
}
