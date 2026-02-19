/**
 * useRiskBucketDistribution Hook
 *
 * Fetches churn risk bucket aggregation (High, Medium, Low)
 * POST /risk-analysis/risk-bucket
 *
 * Currently only used at product item level
 * Filters by Product_Item_Name and date range (Month)
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { fetchRiskBucket, type RiskBucketFilter } from '@/services/api/backendApi';

export interface RiskBucketData {
  category: string;        // "High", "Medium", "Low"
  customerCount: number;   // Number of customers in this risk bucket
  percentage: number;      // Percentage of total
  color: string;           // Color for chart
}

interface RiskBucketResult {
  data: RiskBucketData[];
  totalCustomers: number;
  isLoading: boolean;
  error: Error | null;
}

// Risk category colors
const RISK_COLORS: Record<string, string> = {
  'High': '#03045e',       // brand-900
  'High Risk': '#03045e',
  'Medium': '#0077b6',     // brand-700
  'Medium Risk': '#0077b6',
  'Low': '#ade8f4',        // brand-200
  'Low Risk': '#ade8f4',
};

/**
 * Fetch risk bucket distribution for product item level
 * Only enabled when active stage is 'product_item'
 */
export function useRiskBucketDistribution(
  itemProductName: string | null | undefined
): RiskBucketResult {
  const dateRange = useDateRangeStore(state => state.dateRange);
  const activeStage = useActiveStageStore(state => state.activeStage);

  if (import.meta.env.DEV) {
    console.log('[useRiskBucketDistribution] Hook called', {
      itemProductName,
      activeStage,
      dateRange
    });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['risk-bucket-distribution', itemProductName, dateRange.startMonth, dateRange.endMonth],
    enabled: activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
    queryFn: async () => {
      console.log('[useRiskBucketDistribution] 🚀 Fetching risk buckets for item:', itemProductName);

      // Build filters
      const filters: RiskBucketFilter = {
        Product_Item_Name: [itemProductName!]
      };

      // Add date range filter: 2-element array for BETWEEN query [start, end]
      if (dateRange.startMonth && dateRange.endMonth) {
        filters.Month = [dateRange.startMonth, dateRange.endMonth];  // BETWEEN [start, end]
      }

      console.log('[useRiskBucketDistribution] Filters:', filters);

      // Call API via service layer
      const apiData = await fetchRiskBucket(filters);

      console.log('[useRiskBucketDistribution] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useRiskBucketDistribution] No data returned');
        return { riskBuckets: [], totalCustomers: 0 };
      }

      // Transform API response
      // Expected format: [{ risk_score_category: "High", customer_count: 123 }, ...]
      const riskBuckets: RiskBucketData[] = apiData.map((item: any) => {
        const category = item.risk_score_category || item.Risk_Score_Category || 'Unknown';

        // Flexible color mapping: match "High", "High Risk", etc.
        let color = '#94a3b8'; // Default gray
        if (category.includes('High')) color = RISK_COLORS['High'];
        else if (category.includes('Medium')) color = RISK_COLORS['Medium'];
        else if (category.includes('Low')) color = RISK_COLORS['Low'];

        return {
          category,
          customerCount: item.customer_count || item.Customer_Count || 0,
          percentage: 0,  // Will calculate below
          color
        };
      });

      // Calculate total and percentages
      const totalCustomers = riskBuckets.reduce((sum, bucket) => sum + bucket.customerCount, 0);
      riskBuckets.forEach(bucket => {
        bucket.percentage = totalCustomers > 0 ? (bucket.customerCount / totalCustomers) * 100 : 0;
      });

      // Sort by risk level (High > Medium > Low)
      const riskOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
      riskBuckets.sort((a, b) => {
        const orderA = riskOrder[a.category as keyof typeof riskOrder] || 99;
        const orderB = riskOrder[b.category as keyof typeof riskOrder] || 99;
        return orderA - orderB;
      });

      console.log('[useRiskBucketDistribution] ✅ Processed', riskBuckets.length, 'risk buckets');
      return { riskBuckets, totalCustomers };
    },
  });

  return {
    data: data?.riskBuckets || [],
    totalCustomers: data?.totalCustomers || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
