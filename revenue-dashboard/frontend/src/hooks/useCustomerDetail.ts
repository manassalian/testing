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
  fetchCustomerCaseStatusDistribution,
  fetchCustomerOpenCasesTimeline,
  fetchCustomerResolvedCasesTimeline,
  fetchCustomerTotalCases,
  fetchCustomerOpenCasesCount,
  CustomerMonthlyRevenueResponse,
  ChurnPredictionsResponse,
  CustomerCaseQueryResponse,
  TotalCasesResponse,
  OpenCasesResponse,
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
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerMonthlyRevenue(
  customerId: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerMonthlyRevenue', customerId, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerMonthlyRevenue(customerId, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerId && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch churn predictions for a customer
 * @param customerId - Customer ID
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerChurnPredictions(
  customerId: string,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  return useQuery({
    queryKey: ['customerChurnPredictions', customerId, bu, product, productItem],
    queryFn: () => fetchCustomerChurnPredictions(customerId, bu, product, productItem),
    enabled: !!customerId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch case status distribution for a customer
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerCaseStatusDistribution(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerCaseStatusDistribution', customerName, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerCaseStatusDistribution(customerName, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch open cases timeline for a customer
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerOpenCasesTimeline(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerOpenCasesTimeline', customerName, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerOpenCasesTimeline(customerName, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch resolved cases timeline for a customer
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerResolvedCasesTimeline(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerResolvedCasesTimeline', customerName, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerResolvedCasesTimeline(customerName, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * ✅ KPI METRIC: Fetch total support cases count for a customer with date filter
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerTotalCases(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerTotalCases', customerName, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerTotalCases(customerName, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * ✅ KPI METRIC: Fetch open support cases count for a customer with date filter
 * @param customerName - Customer name
 * @param startMonth - Start month (YYYYMM format), uses default if not provided
 * @param endMonth - End month (YYYYMM format), uses default if not provided
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 */
export function useCustomerOpenCasesCount(
  customerName: string,
  startMonth?: number | null,
  endMonth?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
) {
  // Use provided dates or default to last 12 months
  const dates = (startMonth && endMonth) ? { startMonth, endMonth } : getDefaultDateRange();

  return useQuery({
    queryKey: ['customerOpenCasesCount', customerName, dates.startMonth, dates.endMonth, bu, product, productItem],
    queryFn: () => fetchCustomerOpenCasesCount(customerName, dates.startMonth, dates.endMonth, bu, product, productItem),
    enabled: !!customerName && !!dates.startMonth && !!dates.endMonth,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
