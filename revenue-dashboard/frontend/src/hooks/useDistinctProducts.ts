/**
 * useDistinctProducts Hook
 *
 * Fetches distinct products with full hierarchy from the dataset
 * Uses GET /dim/products endpoint
 *
 * Returns: Array of { product_key, product_name, sub_product_name, product_item_name }
 * This provides the complete product hierarchy in one call
 */

import { useQuery } from '@tanstack/react-query';
import { fetchDistinctProducts, ProductDimension } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Custom hook for fetching distinct products with hierarchy
 *
 * React Query benefits:
 * - Automatic caching (10 min fresh, 30 min retention)
 * - Only fetches once when needed
 * - Loading/error states handled
 */
export const useDistinctProducts = () => {
  const { isAuthenticated, localToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['distinct-products'],
    queryFn: async () => {
      console.log('[useDistinctProducts] Fetching distinct products...');
      const response = await fetchDistinctProducts();
      console.log('[useDistinctProducts] ✅ Received product data:', response);
      return response;
    },
    enabled: isAuthenticated && !!localToken,
    staleTime: 10 * 60 * 1000,  // 10 minutes (product list doesn't change often)
    gcTime: 30 * 60 * 1000,      // 30 minutes cache retention
  });

  return {
    products: data || [],
    isLoading,
    error
  };
};
