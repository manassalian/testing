
/**
 * useDistinctBusinessUnits Hook
 *
 * Fetches distinct business units from the dataset for BU selection
 * Uses GET /dim/bu-dataset endpoint
 *
 * Returns: Array of { bu_id, bu_name } directly from fact table
 * This is simpler than the full BU dimension API and only returns BUs with data
 */

import { useQuery } from '@tanstack/react-query';
import { fetchDistinctBusinessUnits } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';

export interface DistinctBU {
  bu_id: string;
  bu_name: string;
}

/**
 * Custom hook for fetching distinct business units
 *
 * React Query benefits:
 * - Automatic caching (10 min fresh, 30 min retention)
 * - Only fetches once when user visits BU selection
 * - Loading/error states handled
 */
export const useDistinctBusinessUnits = () => {
  const { isAuthenticated, localToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['distinct-business-units'],
    queryFn: async () => {
      console.log('[useDistinctBusinessUnits] Fetching distinct BUs...');
      const response = await fetchDistinctBusinessUnits();
      console.log('[useDistinctBusinessUnits] ✅ Received BU data:', response);
      return response;
    },
    enabled: isAuthenticated && !!localToken,
    staleTime: 30 * 60 * 1000,  // 30 minutes - BU names rarely change (dimension data)
    gcTime: 30 * 60 * 1000,      // 30 minutes cache retention
  });

  return {
    businessUnits: data || [],
    isLoading,
    error
  };
};
