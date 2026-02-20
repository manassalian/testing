/**
 * Customer Service
 * API functions for Customer operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/customer - Get paginated customers
 * - GET /api/v1/dim/customer/{customer_key} - Get customer by UUID
 * - POST /api/v1/dim/customer - Create new customer
 * - DELETE /api/v1/dim/customer/{customer_key} - Delete customer
 */

import { apiFetch } from './api/client';
import type {
  ApiResponse,
  PaginatedResponse,
  Customer,
  CustomerCreate,
} from './types/api';

/**
 * Get paginated list of customers
 * 
 * GET /api/v1/dim/customer?offset=0&limit=50
 * 
 * @param offset - Number of items to skip (default: 0)
 * @param limit - Maximum number of items to return (default: 50, max: 500)
 * @returns Promise<PaginatedResponse<Customer>> - Paginated customer list
 * 
 * @example
 * ```typescript
 * const result = await getCustomersPaginated(0, 50);
 * console.log(`Total: ${result.total}, Items: ${result.items.length}`);
 * ```
 */
export async function getCustomersPaginated(
  offset: number = 0,
  limit: number = 50
): Promise<PaginatedResponse<Customer>> {
  const response = await apiFetch<ApiResponse<PaginatedResponse<Customer>>>(
    `/api/v1/dim/customer?offset=${offset}&limit=${limit}`
  );
  if (!response.data) {
    throw new Error('Failed to fetch customers');
  }
  return response.data;
}

/**
 * Get customer by UUID
 * 
 * GET /api/v1/dim/customer/{customer_key}
 * 
 * @param customerKey - Customer UUID
 * @returns Promise<Customer> - Customer details
 * 
 * @example
 * ```typescript
 * const customer = await getCustomerByKey('123e4567-e89b-12d3-a456-426614174000');
 * ```
 */
export async function getCustomerByKey(customerKey: string): Promise<Customer> {
  const response = await apiFetch<ApiResponse<Customer>>(
    `/api/v1/dim/customer/${customerKey}`
  );
  if (!response.data) {
    throw new Error(`Customer ${customerKey} not found`);
  }
  return response.data;
}

/**
 * Create a new customer
 * 
 * POST /api/v1/dim/customer
 * 
 * @param customerData - Customer creation data
 * @returns Promise<{ customer_id: string }> - Created customer UUID
 * 
 * @example
 * ```typescript
 * const result = await createCustomer({
 *   customer: 'CUST001',
 *   customer_name: 'Acme Corporation',
 *   country_code: 'US',
 *   is_active: true
 * });
 * ```
 */
export async function createCustomer(
  customerData: CustomerCreate
): Promise<{ customer_id: string }> {
  const response = await apiFetch<ApiResponse<{ customer_id: string }>>(
    '/api/v1/dim/customer',
    {
      method: 'POST',
      body: JSON.stringify(customerData),
    }
  );
  if (!response.data) {
    throw new Error('Failed to create customer');
  }
  return response.data;
}

/**
 * Delete a customer
 * 
 * DELETE /api/v1/dim/customer/{customer_key}
 * 
 * @param customerKey - Customer UUID to delete
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * await deleteCustomer('123e4567-e89b-12d3-a456-426614174000');
 * ```
 */
export async function deleteCustomer(customerKey: string): Promise<void> {
  await apiFetch<ApiResponse>(`/api/v1/dim/customer/${customerKey}`, {
    method: 'DELETE',
  });
}
