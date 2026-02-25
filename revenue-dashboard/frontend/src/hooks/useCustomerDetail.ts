/**
 * Customer Detail Hooks
 * Hooks for fetching customer detail data (revenue, churn, support cases)
 *
 * Date range is passed as parameters to keep hook order consistent
 */

import { useQuery } from '@tanstack/react-query';
import {
  fetchCustomerMonthlyRevenue,
  fetchCustomerChurnPredictions,
  fetchCustomerSupportCases,
  CustomerMonthlyRevenueResponse,
  ChurnPredictionsResponse,
  CustomerCaseQueryResponse,
} from '@/services/customer';

/**
 * Get default date range (last 12 months from today)
 * Used as fallback when date range not set
 */
function getDefaultDateRange() {
  const endMonth = new Date();
  const startMonth = new Date();
  startMonth.setMonth(startMonth.getMonth() - 12);

  const formatMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return parseInt(`${year}${month}`);
  };

  return {
    startMonth: formatMonth(startMonth),
    endMonth: formatMonth(endMonth),
  };
}

/**
 * Fetch monthly revenue for a customer
 * @param customerId - Customer ID
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 */
export function useCustomerMonthlyRevenue(
  customerId: string,
  startMonth?: number | null,
  endMonth?: number | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerMonthlyRevenue', customerId, dates.startMonth, dates.endMonth],
    queryFn: () => fetchCustomerMonthlyRevenue(customerId, dates.startMonth, dates.endMonth),
    enabled: !!customerId && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch churn predictions for a customer
 * @param customerId - Customer ID
 */
export function useCustomerChurnPredictions(customerId: string) {
  return useQuery({
    queryKey: ['customerChurnPredictions', customerId],
    queryFn: () => fetchCustomerChurnPredictions(customerId),
    enabled: !!customerId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch support cases for a customer
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param productItemName - Optional product item filter
 */
export function useCustomerSupportCases(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  productItemName?: string
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerSupportCases', customerName, productItemName, dates.startMonth, dates.endMonth],
    queryFn: () =>
      fetchCustomerSupportCases(customerName, dates.startMonth, dates.endMonth, productItemName),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
