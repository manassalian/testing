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

/**
 * Generate array of all months between start and end (inclusive)
 * Used for Churn Timeline API which uses IN clause instead of BETWEEN
 * Example: generateMonthRange(202501, 202503) => [202501, 202502, 202503]
 */
export function generateMonthRange(startMonth: number, endMonth: number): number[] {
  const months: number[] = [];
  let current = startMonth;

  while (current <= endMonth) {
    months.push(current);

    // Increment month
    const year = Math.floor(current / 100);
    const month = current % 100;

    if (month === 12) {
      current = (year + 1) * 100 + 1; // January of next year
    } else {
      current = year * 100 + (month + 1); // Next month
    }
  }

  return months;
}

/**
 * Convert to Churn Timeline filter format
 * Backend expects: { Month: [202501, 202502, 202503, ...] } for SQL IN
 * Example: { Month: [202501, 202502, 202503] }
 */
export function toChurnTimelineFilter(dateRange: DateRange) {
  if (!dateRange.startMonth || !dateRange.endMonth) return {};
  return { Month: generateMonthRange(dateRange.startMonth, dateRange.endMonth) };
}
