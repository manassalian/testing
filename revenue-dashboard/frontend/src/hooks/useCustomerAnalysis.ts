/**
 * useCustomerAnalysis Hook
 *
 * Manages customer analysis data (divisions and revenue) with React Query caching
 * POST /customer_analysis/customers/revenue
 * GET /dim/active
 *
 * React Query benefits:
 * - Automatic caching per filter combination (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - Smooth pagination with prefetching
 */

import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchActiveDivisions,
  Division,
  fetchCustomerRevenueData,
  CustomerRevenueFilters,
  CustomerRevenueResponse,
  CustomerRevenueRow,
} from '@/services/api/backendApi'

/**
 * Query key factory for customer analysis
 */
export const customerAnalysisKeys = {
  all: ['customer-analysis'] as const,
  divisions: () => [...customerAnalysisKeys.all, 'divisions'] as const,
  customerRevenue: () => [...customerAnalysisKeys.all, 'revenue'] as const,
  customerRevenueList: (filters: CustomerRevenueFilters) =>
    [...customerAnalysisKeys.customerRevenue(), filters] as const,
}

/**
 * Fetch list of active divisions
 * Cached for 30 minutes - rarely changes
 */
export function useDivisionsQuery() {
  console.log('[useDivisionsQuery] Hook initialized')

  return useQuery({
    queryKey: customerAnalysisKeys.divisions(),
    queryFn: async () => {
      console.log('[useDivisionsQuery] 🔵 Fetching divisions...')
      const data = await fetchActiveDivisions()
      console.log('[useDivisionsQuery] ✅ Received', data.length, 'divisions')
      return data
    },
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour (cache time)
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  })
}

/**
 * Fetch paginated customer revenue data
 * Cached per page/filter combination for 5 minutes
 */
export function useCustomerRevenueQuery(filters: CustomerRevenueFilters) {
  console.log('[useCustomerRevenueQuery] Hook initialized with filters:', filters)

  return useQuery({
    queryKey: customerAnalysisKeys.customerRevenueList(filters),
    queryFn: async () => {
      console.log('[useCustomerRevenueQuery] 🔵 Fetching revenue data with filters:', filters)
      const data = await fetchCustomerRevenueData(filters)
      console.log('[useCustomerRevenueQuery] ✅ Received', data.data?.length || 0, 'customers')
      return data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 1,
  })
}

/**
 * Prefetch next page of customer revenue
 * Improves UX by loading next page in background
 */
export function usePrefetchCustomerRevenueNextPage(
  currentFilters: CustomerRevenueFilters,
  totalPages: number
) {
  const queryClient = useQueryClient()

  const prefetchNextPage = () => {
    if (!currentFilters.page || currentFilters.page >= totalPages) {
      console.log('[usePrefetchCustomerRevenueNextPage] Skip prefetch: already at last page')
      return
    }

    const nextPageFilters = {
      ...currentFilters,
      page: (currentFilters.page || 1) + 1,
    }

    console.log('[usePrefetchCustomerRevenueNextPage] 🔄 Prefetching page', nextPageFilters.page)

    queryClient.prefetchQuery({
      queryKey: customerAnalysisKeys.customerRevenueList(nextPageFilters),
      queryFn: () => fetchCustomerRevenueData(nextPageFilters),
      staleTime: 5 * 60 * 1000,
    })
  }

  return prefetchNextPage
}

/**
 * Composed hook for customer analysis view
 * Manages both divisions and revenue data with caching
 *
 * Returns all data, loading, and error states
 */
export function useCustomerAnalysisData(initialFilters: CustomerRevenueFilters = {}) {
  console.log('[useCustomerAnalysisData] Hook initialized with filters:', initialFilters)

  const divisionsQuery = useDivisionsQuery()

  const filters = {
    limit: initialFilters.limit || 50,
    page: initialFilters.page || 1,
    ...initialFilters,
  }

  const revenueQuery = useCustomerRevenueQuery(filters)

  const prefetchNext = usePrefetchCustomerRevenueNextPage(
    filters,
    revenueQuery.data?.total_pages || 1
  )

  // Log combined state changes
  console.log('[useCustomerAnalysisData] State:', {
    divisionsLoading: divisionsQuery.isLoading,
    revenueLoading: revenueQuery.isLoading,
    divisionsCount: divisionsQuery.data?.length || 0,
    customersCount: revenueQuery.data?.data?.length || 0,
    totalRecords: revenueQuery.data?.total_records || 0,
  })

  const customersData = revenueQuery.data?.data || [];

  console.log('[useCustomerAnalysisData] RETURNING CUSTOMERS:', {
    customersCount: customersData.length,
    data: customersData,
    revenueQueryData: revenueQuery.data,
  });

  return {
    // Divisions
    divisions: divisionsQuery.data || [],
    divisionsLoading: divisionsQuery.isLoading,
    divisionsError: divisionsQuery.error,

    // Customers
    customers: customersData,
    pagination: {
      page: revenueQuery.data?.page || 1,
      limit: revenueQuery.data?.limit || 50,
      totalRecords: revenueQuery.data?.total_records || 0,
      totalPages: revenueQuery.data?.total_pages || 1,
      hasNext: revenueQuery.data?.has_next || false,
      hasPrevious: revenueQuery.data?.has_previous || false,
    },
    customersLoading: revenueQuery.isLoading,
    customersError: revenueQuery.error,
    prefetchNext,

    // Combined state
    isLoading: divisionsQuery.isLoading || revenueQuery.isLoading,
    error: divisionsQuery.error || revenueQuery.error,
  }
}
