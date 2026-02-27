/**
 * useRiskPredictions Hook
 *
 * Fetches paginated customer risk predictions
 * POST /risk-analysis/risk-predictions/paginated
 *
 * Features:
 * - Returns customer risk data with churn probability
 * - Supports pagination (offset/limit)
 * - Filters by BU, Product hierarchy
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRiskPredictions, RiskPredictionFilter } from '@/services/api/backendApi';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';

export interface CustomerRiskData {
  customerId: string;
  customerName: string;
  churnProbability: number;
  riskCategory: string;
  country: string;
}

interface RiskPredictionsResult {
  data: CustomerRiskData[];
  total: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch customer risk predictions for product item level
 */
export function useRiskPredictions(params: {
  itemProductName?: string | null;
  limit?: number;
  offset?: number;
} = {}): RiskPredictionsResult {
  const { itemProductName, limit = 50, offset = 0 } = params;

  // Get selected BU name from store
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);

  console.log('[useRiskPredictions] Hook called with:', { itemProductName, limit, offset, selectedBuName });

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['risk-predictions', selectedBuName, itemProductName, offset, limit],
    enabled: !!itemProductName, // Only fetch when product item is selected
    staleTime: 15 * 60 * 1000,  // 15 minutes - risk predictions update daily
    queryFn: async () => {
      console.log('[useRiskPredictions] 🚀 Fetching risk predictions for:', itemProductName);

      // Build filters
      const filters: RiskPredictionFilter = {
        offset,
        limit
      };

      // Add BU filter if available (preserve drill-down context)
      if (selectedBuName) {
        filters.business_unit = [selectedBuName];
      }

      // Add product item filter
      if (itemProductName) {
        filters.product_item_name = [itemProductName];
      }

      console.log('[useRiskPredictions] 📋 Filters:', filters);

      const response = await fetchRiskPredictions(filters);

      // Transform to camelCase frontend format
      const transformedData: CustomerRiskData[] = response.items.map(item => ({
        customerId: item.Customer,
        customerName: item.Customer_Name,
        churnProbability: item.Churn_Probability,
        riskCategory: item.Risk_Score_Category,
        country: item.Customer_Country_Code
      }));

      console.log('[useRiskPredictions] ✅ Transformed data:', transformedData.length, 'customers');

      return {
        data: transformedData,
        total: response.total
      };
    },
  });

  return {
    data: data?.data || [],
    total: data?.total || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
