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
  divisions?: string[];        // ✅ Business divisions (array)
  division_count?: number;     // ✅ Division count
  business_units?: string[];   // ✅ Business units (array)
  business_unit_count?: number; // ✅ Business unit count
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
  customer_id?: string;    // ✅ Search by Customer ID (Account-XXXX)
  customer_name?: string;  // ✅ Search by Customer Name
  product?: string;        // ✅ Product filter for global filtering
  product_item?: string;   // ✅ Product item filter for global filtering
  bu?: string;             // ✅ NEW: Business unit filter
  sort_by?: string;        // ✅ NEW: Sort by field (total_revenue, product_count, product_item_count, division_count, business_unit_count)
  sort_order?: string;     // ✅ NEW: Sort order (asc, desc)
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
 *   customer_id: 'Account-107693'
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
    ...(filters.customer_id && { customer_id: filters.customer_id }),       // ✅ FIXED: Use customer_id instead of search
    ...(filters.customer_name && { customer_name: filters.customer_name }), // ✅ FIXED: Use customer_name instead of search
    ...(filters.product && { product: filters.product }),
    ...(filters.product_item && { product_item: filters.product_item }),
    ...(filters.bu && { bu: filters.bu }),                                  // ✅ NEW: BU filter
    ...(filters.sort_by && { sort_by: filters.sort_by }),                  // ✅ NEW: Sort by field
    ...(filters.sort_order && { sort_order: filters.sort_order }),         // ✅ NEW: Sort order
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

// ========== Customer Detail Endpoints ==========

/**
 * Monthly revenue data for a customer
 */
export interface CustomerMonthlyRevenueRow {
  customer: string;
  customer_name: string;
  month: number;
  total_revenue: number;
}

/**
 * Monthly revenue response
 */
export interface CustomerMonthlyRevenueResponse {
  data: CustomerMonthlyRevenueRow[];
}

/**
 * Fetch monthly revenue for a specific customer
 * POST /customer_analysis/customers/revenue/monthly
 *
 * @param customer - Customer ID (e.g., "Account-006954")
 * @param start_month - Start month (YYYYMM format)
 * @param end_month - End month (YYYYMM format)
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Monthly revenue data
 */
export async function fetchCustomerMonthlyRevenue(
  customer: string,
  start_month: number,
  end_month: number,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<CustomerMonthlyRevenueResponse> {
  console.log('[fetchCustomerMonthlyRevenue] Fetching for customer:', customer, {bu, product, productItem});

  const payload: any = {
    customer,
    start_month,
    end_month,
    // Apply drill-down filters if provided
    ...(bu && { bu }),
    ...(product && { product }),
    ...(productItem && { product_item: productItem }),
  };

  const response = await apiFetch<CustomerMonthlyRevenueResponse>(
    '/customer_analysis/customers/revenue/monthly',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerMonthlyRevenue] ✅ Received', response.data?.length || 0, 'months');
  return response;
}

/**
 * Churn prediction for a customer
 */
export interface ChurnPredictionRow {
  customer: string;
  customer_name: string;
  product_item_name: string;
  churn_probability: number;
  risk_score_category: string;
  total_revenue: number;
}

/**
 * Churn predictions response
 */
export interface ChurnPredictionsResponse {
  customer: string;
  customer_name: string;
  records: ChurnPredictionRow[];
}

/**
 * Fetch churn predictions for a specific customer
 * POST /customer_analysis/customers/churn/predictions
 *
 * @param customer_id - Customer ID
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Churn predictions with risk scores
 */
export async function fetchCustomerChurnPredictions(
  customer_id: string,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<ChurnPredictionsResponse> {
  console.log('[fetchCustomerChurnPredictions] Fetching for customer:', customer_id, {bu, product, productItem});

  const payload: any = {
    customer_id,
    // Apply drill-down filters if provided
    ...(bu && { bu }),
    ...(product && { product }),
    ...(productItem && { product_item: productItem }),
  };

  const response = await apiFetch<ChurnPredictionsResponse>(
    '/customer_analysis/customers/churn/predictions',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerChurnPredictions] ✅ Received', response.records?.length || 0, 'product items');
  return response;
}

/**
 * Support case data for a customer
 */
export interface CustomerCaseRow {
  Account_Name: string;
  Status: string;
  Opened_YYYYMM: number;
  Resolved_YYYYMM: number;
  CaseType: string;
  ServiceBusinessUnit: string;
  MainProductName: string;
  SubProductName: string;
  ProductItemName: string;
  ContactChannel: string;
  case_count: number;
}

/**
 * Support case query response
 */
export interface CustomerCaseQueryResponse {
  data: CustomerCaseRow[];
}

/**
 * Fetch total support cases count for a customer with date filter
 * POST /customer_analysis/customers/case/query
 *
 * **KPI METRIC**: Returns total case count across all statuses within date range
 *
 * @param account_name - Customer account name
 * @param start_month - Start month (YYYYMM format)
 * @param end_month - End month (YYYYMM format)
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Total case count
 */
export interface TotalCasesResponse {
  total_cases: number;
}

export async function fetchCustomerTotalCases(
  account_name: string,
  start_month: number,
  end_month: number,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<TotalCasesResponse> {
  console.log('[fetchCustomerTotalCases] Fetching for customer:', account_name, {start_month, end_month, bu, product, productItem});

  const payload: any = {
    Account_Name: account_name,
    Opened_YYYYMM_start: start_month,
    Opened_YYYYMM_end: end_month,
    group_by: [],  // No grouping, just aggregated count
    // Apply drill-down filters if provided
    ...(bu && { ServiceBusinessUnit: bu }),
    ...(product && { MainProductName: product }),
    ...(productItem && { ProductItemName: productItem }),
  };

  const response = await apiFetch(
    '/customer_analysis/customers/case/query',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  const data = Array.isArray(response) ? response : ((response as any)?.data || []);
  const totalCases = data.reduce((sum: number, row: any) => sum + (row.case_count || 0), 0);

  console.log('[fetchCustomerTotalCases] ✅ Total cases:', totalCases);
  return { total_cases: totalCases };
}

/**
 * Fetch open support cases count for a customer with date filter
 * POST /customer_analysis/customers/case/query
 *
 * **KPI METRIC**: Returns count of open cases within date range
 *
 * @param account_name - Customer account name
 * @param start_month - Start month (YYYYMM format)
 * @param end_month - End month (YYYYMM format)
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Open cases count
 */
export interface OpenCasesResponse {
  open_cases: number;
}

export async function fetchCustomerOpenCasesCount(
  account_name: string,
  start_month: number,
  end_month: number,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<OpenCasesResponse> {
  console.log('[fetchCustomerOpenCasesCount] Fetching for customer:', account_name, {start_month, end_month, bu, product, productItem});

  const payload: any = {
    Account_Name: account_name,
    Status: 'Open',
    Opened_YYYYMM_start: start_month,
    Opened_YYYYMM_end: end_month,
    group_by: [],  // No grouping, just aggregated count
    // Apply drill-down filters if provided
    ...(bu && { ServiceBusinessUnit: bu }),
    ...(product && { MainProductName: product }),
    ...(productItem && { ProductItemName: productItem }),
  };

  const response = await apiFetch(
    '/customer_analysis/customers/case/query',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  const data = Array.isArray(response) ? response : ((response as any)?.data || []);
  const openCases = data.reduce((sum: number, row: any) => sum + (row.case_count || 0), 0);

  console.log('[fetchCustomerOpenCasesCount] ✅ Open cases:', openCases);
  return { open_cases: openCases };
}

/**
 * Fetch support cases for a specific customer - Case Status Distribution
 * POST /customer_analysis/customers/case/query
 *
 * @param account_name - Customer account name (e.g., "Psykolog Louise H. Westergaard")
 * @param start_month - Start month (YYYYMM format) - Optional
 * @param end_month - End month (YYYYMM format) - Optional
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Support case data grouped by Status
 */
export async function fetchCustomerCaseStatusDistribution(
  account_name: string,
  start_month?: number | null,
  end_month?: number | null,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<CustomerCaseQueryResponse> {
  console.log('[fetchCustomerCaseStatusDistribution] Fetching for customer:', account_name, {start_month, end_month, bu, product, productItem});

  const payload: any = {
    Account_Name: account_name,
    group_by: ["Status"],
    // Apply date filters if provided
    ...(start_month && { Opened_YYYYMM_start: start_month }),
    ...(end_month && { Opened_YYYYMM_end: end_month }),
    // Apply drill-down filters if provided
    ...(bu && { ServiceBusinessUnit: bu }),
    ...(product && { MainProductName: product }),
    ...(productItem && { ProductItemName: productItem }),
  };

  const response = await apiFetch(
    '/customer_analysis/customers/case/query',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerCaseStatusDistribution] ✅ Raw response:', response);
  // API returns array directly, wrap in { data: [...] } format
  const data = Array.isArray(response) ? response : ((response as any)?.data || []);
  const wrappedResponse: CustomerCaseQueryResponse = {
    data
  };
  console.log('[fetchCustomerCaseStatusDistribution] ✅ Wrapped response:', wrappedResponse);
  return wrappedResponse;
}

/**
 * Fetch open support cases for a specific customer - Opened Timeline
 * POST /customer_analysis/customers/case/query
 *
 * @param account_name - Customer account name
 * @param start_month - Start month for opened cases (YYYYMM)
 * @param end_month - End month for opened cases (YYYYMM)
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Support case data grouped by Opened_YYYYMM for Open status
 */
export async function fetchCustomerOpenCasesTimeline(
  account_name: string,
  start_month: number,
  end_month: number,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<CustomerCaseQueryResponse> {
  console.log('[fetchCustomerOpenCasesTimeline] Fetching for customer:', account_name, {bu, product, productItem});

  const payload: any = {
    Account_Name: account_name,
    Status: 'Open',
    Opened_YYYYMM_start: start_month,
    Opened_YYYYMM_end: end_month,
    group_by: ["Opened_YYYYMM"],
    // Apply drill-down filters if provided
    ...(bu && { ServiceBusinessUnit: bu }),
    ...(product && { MainProductName: product }),
    ...(productItem && { ProductItemName: productItem }),
  };

  const response = await apiFetch(
    '/customer_analysis/customers/case/query',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerOpenCasesTimeline] ✅ Raw response:', response);
  // API returns array directly, wrap in { data: [...] } format
  const data = Array.isArray(response) ? response : ((response as any)?.data || []);
  const wrappedResponse: CustomerCaseQueryResponse = {
    data
  };
  console.log('[fetchCustomerOpenCasesTimeline] ✅ Wrapped response:', wrappedResponse);
  return wrappedResponse;
}

/**
 * Fetch resolved support cases for a specific customer - Resolved Timeline
 * POST /customer_analysis/customers/case/query
 *
 * @param account_name - Customer account name
 * @param start_month - Start month for resolved cases (YYYYMM)
 * @param end_month - End month for resolved cases (YYYYMM)
 * @param bu - Optional: Business Unit filter (drill-down context)
 * @param product - Optional: Product filter (drill-down context)
 * @param productItem - Optional: Product Item filter (drill-down context)
 * @returns Support case data grouped by Resolved_YYYYMM for Resolved/Closed status
 */
export async function fetchCustomerResolvedCasesTimeline(
  account_name: string,
  start_month: number,
  end_month: number,
  bu?: string | null,
  product?: string | null,
  productItem?: string | null
): Promise<CustomerCaseQueryResponse> {
  console.log('[fetchCustomerResolvedCasesTimeline] Fetching for customer:', account_name, {bu, product, productItem});

  const payload: any = {
    Account_Name: account_name,
    Status: 'Resolved',
    Opened_YYYYMM_start: start_month,
    Opened_YYYYMM_end: end_month,
    group_by: ["Opened_YYYYMM"],
    // Apply drill-down filters if provided
    ...(bu && { ServiceBusinessUnit: bu }),
    ...(product && { MainProductName: product }),
    ...(productItem && { ProductItemName: productItem }),
  };

  const response = await apiFetch(
    '/customer_analysis/customers/case/query',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  console.log('[fetchCustomerResolvedCasesTimeline] ✅ Raw response:', response);
  // API returns array directly, wrap in { data: [...] } format
  const data = Array.isArray(response) ? response : ((response as any)?.data || []);
  const wrappedResponse: CustomerCaseQueryResponse = {
    data
  };
  console.log('[fetchCustomerResolvedCasesTimeline] ✅ Wrapped response:', wrappedResponse);
  return wrappedResponse;
}
