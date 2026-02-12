/**
 * useOverallSupportMetrics Hook
 *
 * Fetches support case metrics for overall level from backend API
 * Used in KPIs for Total Support Tickets and Resolution Rate
 */

import { useState, useEffect } from 'react';
import { fetchSupportCaseMetrics, type CaseMetricResponse } from '@/services/api/backendApi';

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch overall support case metrics
 * Calls: POST /support_case/metric-report?level=overall
 */
export function useOverallSupportMetrics(): SupportMetrics {
  console.log('[useOverallSupportMetrics] Hook mounted/rendered');

  const [metrics, setMetrics] = useState<SupportMetrics>({
    totalTickets: 0,
    resolvedTickets: 0,
    resolutionRate: 0,
    isLoading: true,
    error: null,
  });

  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    // Prevent multiple fetches
    if (hasFetched) {
      console.log('[useOverallSupportMetrics] Already fetched, skipping');
      return;
    }

    console.log('[useOverallSupportMetrics] useEffect triggered');

    let isMounted = true;

    const fetchMetrics = async () => {
      console.log('[useOverallSupportMetrics] Starting fetch...');
      try {
        const data = await fetchSupportCaseMetrics('overall');
        console.log('[useOverallSupportMetrics] Received data:', data);

        if (!isMounted) {
          console.log('[useOverallSupportMetrics] Component unmounted, skipping state update');
          return;
        }

        setHasFetched(true); // Mark as fetched

        // Response format: [{ total_support_tickets, resolved_tickets, resolution_rate_percent }]
        if (data && data.length > 0) {
          const overall = data[0];
          console.log('[useOverallSupportMetrics] Setting metrics:', {
            totalTickets: overall.total_support_tickets,
            resolvedTickets: overall.resolved_tickets,
            resolutionRate: overall.resolution_rate_percent
          });
          setMetrics({
            totalTickets: overall.total_support_tickets || 0,
            resolvedTickets: overall.resolved_tickets || 0,
            resolutionRate: overall.resolution_rate_percent || 0,
            isLoading: false,
            error: null,
          });
        } else {
          console.log('[useOverallSupportMetrics] No data received, using zeros');
          setMetrics({
            totalTickets: 0,
            resolvedTickets: 0,
            resolutionRate: 0,
            isLoading: false,
            error: null,
          });
        }
      } catch (err) {
        console.error('[useOverallSupportMetrics] Error fetching:', err);
        if (!isMounted) return;

        setMetrics({
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
          isLoading: false,
          error: err instanceof Error ? err : new Error('Failed to fetch support metrics'),
        });
      }
    };

    // Call fetch immediately
    fetchMetrics();

    // Cleanup function
    return () => {
      console.log('[useOverallSupportMetrics] Cleanup - component unmounting');
      isMounted = false;
    };
  }, []); // Empty dependency array - run once on mount

  return metrics;
}
