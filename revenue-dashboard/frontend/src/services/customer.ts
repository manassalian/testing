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
    `/dim/customer?offset=${offset}&limit=${limit}`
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
    `/dim/customer/${customerKey}`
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
    '/dim/customer',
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
  await apiFetch<ApiResponse>(`/dim/customer/${customerKey}`, {
    method: 'DELETE',
  });
}

// ========== Customer Analysis Endpoints ==========

/**
 * Customer revenue row data
 */
export interface CustomerRevenueRow {
  customer: string;
  customer_name: string;
  product_count: number;
  products: string[];
  product_item_count: number;
  product_items: string[];
  total_revenue: number;
  average_revenue: number;
}

/**
 * Paginated customer revenue response
 */
export interface CustomerRevenueResponse {
  page: number;
  limit: number;
  total_records: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
  data: CustomerRevenueRow[];
}

/**
 * Customer revenue filters
 */
export interface CustomerRevenueFilters {
  limit?: number;
  page?: number;
  division_id?: string;
  search?: string;
  product?: string;        // ✅ NEW: Product filter for global filtering
  product_item?: string;   // ✅ NEW: Product item filter for global filtering
}

/**
 * Fetch paginated customer revenue data
 * POST /customer_analysis/customers/revenue
 *
 * @param filters - Pagination and filter parameters
 * @returns Paginated customer revenue data
 *
 * @example
 * ```typescript
 * const result = await fetchCustomerRevenueData({
 *   limit: 50,
 *   page: 1,
 *   division_id: 'DIV001',
 *   search: 'Acme'
 * });
 * ```
 */
export async function fetchCustomerRevenueData(
  filters: CustomerRevenueFilters
): Promise<CustomerRevenueResponse> {
  console.log('[fetchCustomerRevenueData] Fetching customer revenue with filters:', filters);

  const payload = {
    limit: filters.limit || 50,
    page: filters.page || 1,
    ...(filters.division_id && { division_id: filters.division_id }),
    ...(filters.search && { search: filters.search }),
    ...(filters.product && { product: filters.product }),           // ✅ NEW: Product filter
    ...(filters.product_item && { product_item: filters.product_item }), // ✅ NEW: Product item filter
  };

  console.log('[fetchCustomerRevenueData] 🔵 SENDING REQUEST with payload:', JSON.stringify(payload));

  const response = await apiFetch<CustomerRevenueResponse>(
    '/customer_analysis/customers/revenue',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerRevenueData] ✅ Received', response.data?.length || 0, 'customers');
  console.log('[fetchCustomerRevenueData] Pagination:', {
    page: response.page,
    totalRecords: response.total_records,
    totalPages: response.total_pages,
  });

  return response;
}
