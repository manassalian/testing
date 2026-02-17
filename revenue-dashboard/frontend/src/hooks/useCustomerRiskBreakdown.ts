
/**
 * useCustomerRiskBreakdown Hook
 *
 * Fetches customer count segmented by risk level (High/Medium/Low)
 * Currently uses mock data - TODO: Connect to real API endpoint
 *
 * Intended API: POST /analytics/customers/risk-segmentation
 * Expected response: Array of { risk_level: string, customer_count: number }
 */

import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';

export interface CustomerRiskData {
  riskLevel: string;      // "High", "Medium", "Low"
  customerCount: number;  // Number of customers in this risk tier
  percentage: number;     // Percentage of total customers
  color: string;          // Color for chart display
}

interface CustomerRiskBreakdownResult {
  data: CustomerRiskData[];
  totalCustomers: number;
  isLoading: boolean;
  error: Error | null;
}

/** Color palette for risk tiers */
const RISK_COLORS: Record<string, string> = {
  Low: '#10b981',       // emerald-500
  Medium: '#f59e0b',    // amber-500
  High: '#ef4444',      // red-500
};

/**
 * Classify customer risk based on churn probability
 * - Low: churnProbability < 30
 * - Medium: 30 ≤ churnProbability < 60
 * - High: churnProbability ≥ 60
 */
function classifyRisk(churnProbability: number): 'Low' | 'Medium' | 'High' {
  if (churnProbability < 30) return 'Low';
  if (churnProbability < 60) return 'Medium';
  return 'High';
}

/**
 * Fetch customer risk breakdown for product item level
 *
 * TODO: Replace with real API call when backend endpoint is ready:
 * const { data } = useAuthenticatedQuery({
 *   queryKey: ['customer-risk-breakdown', itemProductName],
 *   queryFn: () => fetchCustomerRiskSegmentation(axiosPrivate, itemProductName)
 * })
 */
export function useCustomerRiskBreakdown(
  itemProductName?: string | null
): CustomerRiskBreakdownResult {
  console.log('[useCustomerRiskBreakdown] Called with itemProductName:', itemProductName);

  const { data, totalCustomers } = useMemo(() => {
    // TODO: Replace with real API call
    // For now, using mock data
    const customers = getCustomers();

    // TODO: Filter by itemProductName when real API is available
    // const filteredCustomers = itemProductName
    //   ? customers.filter(c => c.productItem === itemProductName)
    //   : customers;

    let lowCount = 0;
    let mediumCount = 0;
    let highCount = 0;

    customers.forEach((customer: Customer) => {
      const risk = classifyRisk(customer.churnProbability);
      if (risk === 'Low') lowCount++;
      else if (risk === 'Medium') mediumCount++;
      else highCount++;
    });

    const total = lowCount + mediumCount + highCount;

    const riskData: CustomerRiskData[] = [
      {
        riskLevel: 'Low',
        customerCount: lowCount,
        percentage: total > 0 ? (lowCount / total) * 100 : 0,
        color: RISK_COLORS.Low
      },
      {
        riskLevel: 'Medium',
        customerCount: mediumCount,
        percentage: total > 0 ? (mediumCount / total) * 100 : 0,
        color: RISK_COLORS.Medium
      },
      {
        riskLevel: 'High',
        customerCount: highCount,
        percentage: total > 0 ? (highCount / total) * 100 : 0,
        color: RISK_COLORS.High
      },
    ];

    return { data: riskData, totalCustomers: total };
  }, [itemProductName]);

  return {
    data,
    totalCustomers,
    isLoading: false,  // TODO: Use real loading state from query
    error: null,       // TODO: Use real error from query
  };
}
