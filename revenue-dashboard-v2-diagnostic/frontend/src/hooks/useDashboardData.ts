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

      try {
        // Always fetch all BUs for the portfolio view
        const allBUs = await fetchBusinessUnits();
        if (cancelled) return;
        setBusinessUnits(allBUs);

        // If a specific BU is selected, fetch its details
        if (buId) {
          const [buDetails, buProducts, buMetrics] = await Promise.all([
            fetchBusinessUnit(buId),
            fetchProductsByBusinessUnit(buId),
            fetchDashboardMetrics(buId)
          ]);

          if (cancelled) return;

          setCurrentBU(buDetails);
          setProducts(buProducts);
          setMetrics(buMetrics);
        } else {
          // Portfolio-level metrics
          const portfolioMetrics = await fetchDashboardMetrics();
          if (cancelled) return;

          setCurrentBU(null);
          setProducts([]);
          setMetrics(portfolioMetrics);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to load dashboard data'));
        }
      } finally {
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
