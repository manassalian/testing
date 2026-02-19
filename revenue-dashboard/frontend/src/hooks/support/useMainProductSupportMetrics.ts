/**
 * useMainProductSupportMetrics Hook
 *
 * Fetches support case metrics for Main Product level from backend API
 * Used in KPIs for Product dashboard
 */

import { useState, useEffect } from 'react';
import { fetchSupportCaseMetrics, type CaseMetricResponse } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Main Product-level support case metrics
 * Calls: POST /support_case/metric-report?level=main_product
 *
 * @param productName - Product name to filter by
 */
export function useMainProductSupportMetrics(productName: string | null): SupportMetrics {
  console.log('[useMainProductSupportMetrics] Hook called with productName:', productName);

  // Get authentication state
  const { isAuthenticated, localToken } = useAuth();

  const [metrics, setMetrics] = useState<SupportMetrics>({
    totalTickets: 0,
    resolvedTickets: 0,
    resolutionRate: 0,
    isLoading: true,
    error: null,
  });

  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasFetched) {
      setHasFetched(false);
    }
  }, [productName]);

  useEffect(() => {
    // Only fetch when authenticated and token exists
    if (!isAuthenticated || !localToken) {
      console.log('[useMainProductSupportMetrics] Not authenticated or no token, skipping fetch');
      setMetrics(prev => ({ ...prev, isLoading: false }));
      return;
    }

    if (!productName) {
      console.log('[useMainProductSupportMetrics] No product name provided, using zeros');
      setMetrics({
        totalTickets: 0,
        resolvedTickets: 0,
        resolutionRate: 0,
        isLoading: false,
        error: null,
      });
      return;
    }

    if (hasFetched) {
      console.log('[useMainProductSupportMetrics] Already fetched, skipping');
      return;
    }

    console.log('[useMainProductSupportMetrics] useEffect triggered for product:', productName, ', authentication confirmed');

    let isMounted = true;

    const fetchMetrics = async () => {
      console.log('[useMainProductSupportMetrics] Starting fetch for product:', productName);
      try {
        // Filter by SalesItemName (product name)
        const filters = {
          SalesItemName: [productName]
        };

        const data = await fetchSupportCaseMetrics('main_product', null, undefined, filters);
        console.log('[useMainProductSupportMetrics] Received data:', data);

        if (!isMounted) {
          console.log('[useMainProductSupportMetrics] Component unmounted, skipping');
          return;
        }

        setHasFetched(true);

        // Find the matching product in response
        const productData = data.find(item => item.main_product === productName) || data[0];

        if (productData) {
          console.log('[useMainProductSupportMetrics] Setting metrics:', {
            totalTickets: productData.total_support_tickets,
            resolvedTickets: productData.resolved_tickets,
            resolutionRate: productData.resolution_rate_percent
          });
          setMetrics({
            totalTickets: productData.total_support_tickets || 0,
            resolvedTickets: productData.resolved_tickets || 0,
            resolutionRate: productData.resolution_rate_percent || 0,
            isLoading: false,
            error: null,
          });
        } else {
          console.log('[useMainProductSupportMetrics] No data for product, using zeros');
          setMetrics({
            totalTickets: 0,
            resolvedTickets: 0,
            resolutionRate: 0,
            isLoading: false,
            error: null,
          });
        }
      } catch (err) {
        console.error('[useMainProductSupportMetrics] Error fetching:', err);
        if (!isMounted) return;

        setMetrics({
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
          isLoading: false,
          error: err instanceof Error ? err : new Error('Failed to fetch product support metrics'),
        });
      }
    };

    fetchMetrics();

    return () => {
      console.log('[useMainProductSupportMetrics] Cleanup');
      isMounted = false;
    };
  }, [isAuthenticated, localToken, productName, hasFetched]);

  return metrics;
}
