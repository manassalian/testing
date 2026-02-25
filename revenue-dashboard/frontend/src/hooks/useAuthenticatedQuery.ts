/**
 * useAuthenticatedQuery Hook
 *
 * Wrapper around React Query's useQuery that ensures queries only run
 * after authentication is complete and token is available
 */

import { useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';

export function useAuthenticatedQuery<TData = unknown, TError = Error>(
  options: Omit<UseQueryOptions<TData, TError>, 'enabled'> & {
    enabled?: boolean;
  }
): UseQueryResult<TData, TError> {
  const { isAuthenticated, localToken } = useAuth();
  const isEnabled = options.enabled ?? true;

  const finalEnabled = isAuthenticated && !!localToken && isEnabled;

  // Debug: Log auth state for specific queries
  if (options.queryKey?.[0] === 'monthly-ticket-volume' || options.queryKey?.[0] === 'monthly-churn-rate') {
    console.log(`[useAuthenticatedQuery] Auth check for ${options.queryKey?.[0]}:`, {
      isAuthenticated,
      hasToken: !!localToken,
      customEnabled: isEnabled,
      finalEnabled
    });
  }

  return useQuery<TData, TError>({
    ...options,
    // Only fetch when authenticated AND token exists AND custom enabled is true
    enabled: finalEnabled,
    // Default cache settings if not provided
    staleTime: options.staleTime ?? 5 * 60 * 1000,  // 5 minutes
    gcTime: options.gcTime ?? 30 * 60 * 1000,        // 30 minutes
    // FIX: Refetch when query becomes enabled (e.g., when auth completes)
    refetchOnMount: finalEnabled ? 'always' : false,
  });
}
