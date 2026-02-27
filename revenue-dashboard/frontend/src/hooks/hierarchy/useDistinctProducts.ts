/**
 * useDistinctProducts Hook
 *
 * Fetches products associated with a specific Business Unit (BU)
 * Uses GET /dim/product/bu/{bu_id} endpoint
 *
 * Returns: Array of { product_key, product_name, sub_product_name, product_item_name }
 */

import { useQuery } from '@tanstack/react-query';
import { fetchProductsByBU, ProductDimension } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Custom hook for fetching distinct products with hierarchy
 * Now supports optional filtering by Business Unit ID
 *
 * React Query benefits:
 * - Automatic caching (10 min fresh, 30 min retention)
 * - Only fetches once when needed
 * - Loading/error states handled
 */
export const useDistinctProducts = (buId?: string | null) => {
  const { isAuthenticated, localToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['distinct-products', buId],
    queryFn: async () => {
      if (!buId) return [];
      console.log(`[useDistinctProducts] Fetching products for BU: ${buId}...`);
      return await fetchProductsByBU(buId);
    },
    enabled: isAuthenticated && !!localToken,
    staleTime: 30 * 60 * 1000,  // 30 minutes - product names rarely change (dimension data)
    gcTime: 30 * 60 * 1000,      // 30 minutes cache retention
  });

  return {
    products: data || [],
    isLoading,
    error
  };
};
