/**
 * useCustomers Hook
 *
 * Fetches and manages customer data for a product
 */

import { useState, useEffect } from 'react';
import {
  fetchCustomersByProduct,
  fetchCustomer,
  type Customer
} from '@/services/api';

interface UseCustomersResult {
  customers: Customer[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Fetch customers for a specific product
 */
export function useCustomers(productId: string | null): UseCustomersResult {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  useEffect(() => {
    if (!productId) {
      setCustomers([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadCustomers() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCustomersByProduct(productId);
        if (!cancelled) {
          setCustomers(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to load customers'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCustomers();

    return () => {
      cancelled = true;
    };
  }, [productId, refetchTrigger]);

  return {
    customers,
    loading,
    error,
    refetch: () => setRefetchTrigger(prev => prev + 1)
  };
}

interface UseCustomerResult {
  customer: Customer | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Fetch a single customer by ID
 */
export function useCustomer(customerId: string | null): UseCustomerResult {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  useEffect(() => {
    if (!customerId) {
      setCustomer(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadCustomer() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCustomer(customerId);
        if (!cancelled) {
          setCustomer(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to load customer'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCustomer();

    return () => {
      cancelled = true;
    };
  }, [customerId, refetchTrigger]);

  return {
    customer,
    loading,
    error,
    refetch: () => setRefetchTrigger(prev => prev + 1)
  };
}
