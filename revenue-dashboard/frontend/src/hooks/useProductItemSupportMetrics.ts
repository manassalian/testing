/**
 * useProductItemSupportMetrics Hook
 *
 * Fetches support case metrics for Product Item level from backend API
 */

import { useState, useEffect } from 'react';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

export function useProductItemSupportMetrics(itemName: string | null): SupportMetrics {
  const [metrics, setMetrics] = useState<SupportMetrics>({
    totalTickets: 0,
    resolvedTickets: 0,
    resolutionRate: 0,
    isLoading: true,
    error: null,
  });

  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasFetched) setHasFetched(false);
  }, [itemName]);

  useEffect(() => {
    if (!itemName || hasFetched) {
      setMetrics(prev => ({ ...prev, isLoading: false }));
      return;
    }

    let isMounted = true;

    const fetchMetrics = async () => {
      try {
        const data = await fetchSupportCaseMetrics('product_item');
        if (!isMounted) return;

        setHasFetched(true);
        const itemData = data.find(item => item.product_item === itemName) || data[0];

        if (itemData) {
          setMetrics({
            totalTickets: itemData.total_support_tickets || 0,
            resolvedTickets: itemData.resolved_tickets || 0,
            resolutionRate: itemData.resolution_rate_percent || 0,
            isLoading: false,
            error: null,
          });
        } else {
          setMetrics({ totalTickets: 0, resolvedTickets: 0, resolutionRate: 0, isLoading: false, error: null });
        }
      } catch (err) {
        if (!isMounted) return;
        setMetrics({ totalTickets: 0, resolvedTickets: 0, resolutionRate: 0, isLoading: false, error: err as Error });
      }
    };

    fetchMetrics();
    return () => { isMounted = false; };
  }, [itemName, hasFetched]);

  return metrics;
}
