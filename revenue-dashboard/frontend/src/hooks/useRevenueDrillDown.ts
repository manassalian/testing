/**
 * useRevenueDrillDown Hook
 *
 * Fetches revenue metrics with drill-down breakdown
 * Shows products/sub-products ranked by revenue with customer count
 */

import { useState, useEffect } from 'react';
import { fetchRevenueMetrics, type RevenueMetricsResponse } from '@/services/api/backendApi';

interface UseRevenueDrillDownResult {
  data: RevenueMetricsResponse[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch revenue metrics with drill-down
 *
 * @param level - overall | bu | product | sub_product
 * @param drillDimension - What to break down by (e.g., 'product', 'sub_product')
 * @param filters - Optional filters (e.g., {BU: ['EG Construction']})
 */
export function useRevenueDrillDown(
  level: string,
  drillDimension?: string,
  filters?: any
): UseRevenueDrillDownResult {
  const [data, setData] = useState<RevenueMetricsResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasFetched) setHasFetched(false);
  }, [level, drillDimension, JSON.stringify(filters)]);

  useEffect(() => {
    if (hasFetched) {
      console.log('[useRevenueDrillDown] Already fetched, skipping');
      return;
    }

    let isMounted = true;

    const fetchData = async () => {
      console.log('[useRevenueDrillDown] Fetching for level:', level, 'drill:', drillDimension);

      try {
        const extraDimensions = drillDimension ? [drillDimension] : [];
        const extraMetrics = ['total_revenue', 'total_customer'];

        const result = await fetchRevenueMetrics(level, extraDimensions, extraMetrics, filters);

        if (!isMounted) return;

        console.log('[useRevenueDrillDown] Received', result.length, 'items');
        setHasFetched(true);
        setData(result);
        setIsLoading(false);
      } catch (err) {
        if (!isMounted) return;

        console.error('[useRevenueDrillDown] Error:', err);
        setError(err instanceof Error ? err : new Error('Failed to fetch revenue drill-down'));
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [level, drillDimension, hasFetched, JSON.stringify(filters)]);

  return { data, isLoading, error };
}
