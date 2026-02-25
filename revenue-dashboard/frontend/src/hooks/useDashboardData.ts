/**
 * useDashboardData Hook
 *
 * Fetches and manages dashboard data (BUs, products, metrics)
 */

import { useState, useEffect } from 'react';
import {
  fetchBusinessUnits,
  fetchBusinessUnit,
  fetchProductsByBusinessUnit,
  fetchDashboardMetrics,
  type BusinessUnit,
  type Product,
  type DashboardMetrics
} from '@/services/api';

interface UseDashboardDataResult {
  businessUnits: BusinessUnit[];
  currentBU: BusinessUnit | null;
  products: Product[];
  metrics: DashboardMetrics | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Fetch dashboard data based on current scope
 */
export function useDashboardData(buId: string | null = null): UseDashboardDataResult {
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>([]);
  const [currentBU, setCurrentBU] = useState<BusinessUnit | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError(null);

      let hasAnyData = false;

      try {
        // Always fetch all BUs for the portfolio view
        const allBUs = await fetchBusinessUnits();
        if (cancelled) return;
        setBusinessUnits(allBUs);
        hasAnyData = true;

        // If a specific BU is selected, fetch its details
        if (buId) {
          // Fetch each API independently to allow partial data display
          // This prevents one failing API from blocking all data

          // Fetch BU details
          try {
            const buDetails = await fetchBusinessUnit(buId);
            if (!cancelled) {
              setCurrentBU(buDetails);
              hasAnyData = true;
            }
          } catch (err) {
            console.error('Failed to fetch BU details:', err);
            // Continue to fetch other data even if this fails
          }

          // Fetch BU products
          try {
            const buProducts = await fetchProductsByBusinessUnit(buId);
            if (!cancelled) {
              setProducts(buProducts);
              hasAnyData = true;
            }
          } catch (err) {
            console.error('Failed to fetch BU products:', err);
            // Continue to fetch other data even if this fails
          }

          // Fetch BU metrics
          try {
            const buMetrics = await fetchDashboardMetrics(buId);
            if (!cancelled) {
              setMetrics(buMetrics);
              hasAnyData = true;
            }
          } catch (err) {
            console.error('Failed to fetch BU metrics:', err);
            // Continue to fetch other data even if this fails
          }
        } else {
          // Portfolio-level metrics
          try {
            const portfolioMetrics = await fetchDashboardMetrics();
            if (!cancelled) {
              setCurrentBU(null);
              setProducts([]);
              setMetrics(portfolioMetrics);
              hasAnyData = true;
            }
          } catch (err) {
            console.error('Failed to fetch portfolio metrics:', err);
          }
        }
      } catch (err) {
        console.error('Unexpected error in loadData:', err);
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to load dashboard data'));
        }
      } finally {
        // Only set error if we got NO data at all
        if (!cancelled && !hasAnyData) {
          setError(new Error('Failed to load any dashboard data'));
        }

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [buId, refetchTrigger]);

  return {
    businessUnits,
    currentBU,
    products,
    metrics,
    loading,
    error,
    refetch: () => setRefetchTrigger(prev => prev + 1)
  };
}
