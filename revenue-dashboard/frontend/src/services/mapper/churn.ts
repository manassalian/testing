/**
 * Churn Analytics Mapper
 *
 * Transforms data between backend API format (snake_case) and frontend format (camelCase)
 */

import { ChurnMetricApiResponse } from '../types/churn';
import { ChurnRateMetrics, ChurnDistributionData, MonthlyChurnData } from '@/types/domain/churn';
import { ChurnTimelineResponse } from '@/services/api/backendApi';

export default class ChurnMapper {
  /**
   * Convert backend API response to frontend ChurnRateMetrics
   * Used by useOverallChurnRate hook
   */
  static toChurnRateMetrics(data: ChurnMetricApiResponse): ChurnRateMetrics {
    return {
      churnedCustomers: data.churned_customers || 0,
      activeCustomers: data.active_customers || 0,
      totalCustomers: data.total_customers || 0,
      churnRatePercent: Number(data.churn_rate_percent) || 0,
      activeCustomerPercent: Number(data.active_customer_percent) || 0,
    };
  }

  /**
   * Convert backend API response to frontend ChurnDistributionData
   * Used by useChurnDistribution hook
   */
  static toChurnDistributionData(
    data: ChurnMetricApiResponse,
    color: string
  ): ChurnDistributionData {
    const totalCustomers = data.total_customers || 0;
    const customers = data.churn_status === 'Churned'
      ? data.churned_customers
      : data.active_customers;
    const percentage = totalCustomers > 0
      ? (customers / totalCustomers) * 100
      : 0;

    return {
      status: data.churn_status || 'Unknown',
      customers: customers || 0,
      percentage,
      color,
    };
  }

  /**
   * Convert backend API response to frontend MonthlyChurnData
   * Used by useMonthlyChurnRate hook
   */
  static toMonthlyChurnData(data: ChurnMetricApiResponse): MonthlyChurnData {
    const month = data.churn_month || 0;

    return {
      month,
      churnedCustomers: data.churned_customers || 0,
      totalCustomers: data.total_customers || 0,
      churnRatePercent: Number(data.churn_rate_percent) || 0,
      monthLabel: ChurnMapper.formatMonthLabel(month),
    };
  }

  /**
   * Convert timeline API response to frontend MonthlyChurnData
   * Used by useMonthlyChurnRate hook with new timeline endpoint
   * POST /analytics/churn/rate/timeline
   */
  static toMonthlyChurnDataFromTimeline(data: ChurnTimelineResponse): MonthlyChurnData {
    const month = data.churn_month || 0;
    const churnedCount = data.churned_count || 0;
    const activeCount = data.active_count || 0;
    const totalCustomers = churnedCount + activeCount;

    return {
      month,
      churnedCustomers: churnedCount,
      totalCustomers,
      churnRatePercent: Number(data.churn_rate_percent) || 0,
      monthLabel: ChurnMapper.formatMonthLabel(month),
    };
  }

  /**
   * Format YYYYMM to readable month label
   * Example: 202510 → "Oct 2025"
   */
  static formatMonthLabel(yyyymm: number): string {
    const yearStr = Math.floor(yyyymm / 100).toString();
    const monthNum = yyyymm % 100;

    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    const monthName = monthNames[monthNum - 1] || 'Unknown';
    return `${monthName} ${yearStr}`;
  }

  /**
   * Color mapping for churn statuses
   */
  static getStatusColor(status: string): string {
    const colorMap: Record<string, string> = {
      'Churned': '#03045e',    // brand-900
      'Active': '#ade8f4',     // brand-200
      'Unknown': '#94a3b8',    // Gray
    };
    return colorMap[status] || colorMap['Unknown'];
  }
}
