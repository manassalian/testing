/**
 * useBUDimensions Hook
 *
 * Fetches all business units from dimension table
 * GET /dim/bu
 */

import { useState, useEffect } from 'react';
import { fetchBUDimensions, type BUDimension } from '@/services/api/backendApi';

interface UseBUDimensionsResult {
  businessUnits: BUDimension[];
  isLoading: boolean;
  error: Error | null;
}

export function useBUDimensions(): UseBUDimensionsResult {
  const [businessUnits, setBusinessUnits] = useState<BUDimension[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const data = await fetchBUDimensions();

        if (!isMounted) return;

        console.log('[useBUDimensions] Loaded', data.length, 'business units');
        setBusinessUnits(data);
        setIsLoading(false);
      } catch (err) {
        if (!isMounted) return;

        console.error('[useBUDimensions] Error:', err);
        setError(err instanceof Error ? err : new Error('Failed to fetch business units'));
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { businessUnits, isLoading, error };
}
