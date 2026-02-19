/**
 * useSupportCaseMetrics Hook
 *
 * Fetches support case metrics with level-based filtering and metric grouping
 */

import { useState, useEffect } from 'react';
import { fetchSupportCaseMetrics, type CaseMetricResponse } from '@/services/api/backendApi';
import type { SupportCaseFilters } from '@/types/filters';

interface UseSupportCaseMetricsResult {
  data: CaseMetricResponse[] | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useSupportCaseMetrics(
  filters: SupportCaseFilters
): UseSupportCaseMetricsResult {
  const [data, setData] = useState<CaseMetricResponse[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Build filter request
      const caseFilters = {
        ...(filters.status && { Status: [filters.status] }),
        ...(filters.caseType && { CaseType: [filters.caseType] }),
        ...(filters.channel && { ContactChannel: [filters.channel] }),
      };

      const result = await fetchSupportCaseMetrics(
        filters.level,
        filters.metricGrouping,
        undefined,
        Object.keys(caseFilters).length > 0 ? caseFilters : undefined
      );

      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch support case metrics'));
      console.error('Error fetching support case metrics:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters.level, filters.metricGrouping, filters.status, filters.caseType, filters.channel]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  };
}
