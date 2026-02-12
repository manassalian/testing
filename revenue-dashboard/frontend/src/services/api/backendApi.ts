/**
 * Backend API Service
 *
 * Service functions for real backend endpoints:
 * - Support Case metrics
 * - Subscription Revenue metrics
 * - Churn Analysis
 * - Dimension tables (BU, Geography, Product)
 */

import { apiConfig, apiFetch } from './client';

/**
 * Support Case Types
 * (Matches backend schema exactly)
 */
export interface CaseStatusFilter {
  // AVAILABLE FILTERS (for future use):
  Status?: string[];                  // e.g., ["Open", "Closed", "Resolved", "Pending Customer"]
  CaseType?: string[];                // e.g., ["Technical Support", "Bug Report", "Feature Request", "Billing Question"]
  ServiceBusinessUnit?: string[];     // Business unit filter
  Opened_YYYYMM?: number[];           // Month when case was opened (format: YYYYMM, e.g., 202601)
  Resolved_YYYYMM?: number[];         // Month when case was resolved (format: YYYYMM)
  ContactChannel?: string[];          // e.g., ["Email", "Phone", "Chat", "Web"]
  CaseNumber?: string[];              // Specific case numbers
  SalesItemName?: string[];           // Product/item name
  Account_Name?: string[];            // Customer account name
}

export interface CaseMetricResponse {
  // Grouping fields (present based on metric_name)
  status?: string;
  contact_channel?: string;
  case_type?: string;
  opened_yyyymm?: number;
  resolved_yyyymm?: number;

  // Level fields (present based on level)
  bu?: string;
  main_product?: string;              // Note: backend uses "main_product" not "product"
  sub_product?: string;
  product_item?: string;

  // Metrics (always present)
  total_support_tickets: number;
  resolved_tickets?: number;
  resolution_rate_percent?: number;
}

/**
 * Subscription Revenue Types
 */
export interface RevenueMetricsRequest {
  date_key?: number[];
  bu_id?: string[];
  bu_name?: string[];
  product_name?: string[];
  sub_product_name?: string[];
  country_code?: string[];
}

export interface RevenueMetricsResponse {
  // Level fields (present based on level and extra_dimensions)
  month?: string;
  quarter?: string;
  country?: string;
  bu?: string;
  bu_id?: string;
  bu_name?: string;
  product?: string;
  product_name?: string;  // API uses product_name, not product
  sub_product?: string;
  sub_product_name?: string;
  product_item?: string;
  product_item_name?: string;  // API uses product_item_name

  // Metrics (present based on extra_metrics)
  total_revenue?: number;
  total_customer?: number;
  total_product?: number;
  total_subproduct?: number;  // Number of sub-products
  total_product_item?: number;
  average_revenue?: number;
}

/**
 * Churn Analysis Types
 */
export interface ChurnAnalysisRequest {
  StartDate?: string;
  EndDate?: string;
  BU?: string[];
  Product?: string[];
  Geography?: string[];
}

export interface ChurnAnalysisResponse {
  period: string;
  churn_rate: number;
  churned_customers: number;
  total_customers: number;
  revenue_lost: number;
}

/**
 * Dimension Types
 */
export interface GeographyDimension {
  geography_id: string;
  geography_name: string;
  region?: string;
  country?: string;
}

export interface BUDimension {
  bu_id: string;
  bu_name: string;
  div_id?: string;
}

export interface BUDimensionResponse {
  status: number;
  message: string;
  data: BUDimension[];
}

/**
 * ========== SUPPORT CASE ENDPOINTS ==========
 */

/**
 * Fetch support case metrics with level and grouping
 * POST /support_case/metric-report
 *
 * @param level - overall | bu | product | sub_product | product_item
 * @param metricName - status | contact_channel | case_type (optional)
 * @param filters - Filter criteria (optional)
 */
export async function fetchSupportCaseMetrics(
  level: string,
  metricName?: string | null,
  filters?: CaseStatusFilter
): Promise<CaseMetricResponse[]> {
  console.log('[fetchSupportCaseMetrics] Called with:', { level, metricName, filters });
  console.log('[fetchSupportCaseMetrics] useMockData:', apiConfig.useMockData);
  console.log('[fetchSupportCaseMetrics] baseUrl:', apiConfig.baseUrl);

  // REMOVED MOCK DATA CHECK - Always call real API
  const queryParams = new URLSearchParams();
  queryParams.append('level', level);
  if (metricName) {
    queryParams.append('metric_name', metricName);
  }

  const url = `/support_case/metric-report?${queryParams.toString()}`;
  console.log('[fetchSupportCaseMetrics] Calling API:', apiConfig.baseUrl + url);

  return apiFetch<CaseMetricResponse[]>(url, {
    method: 'POST',
    body: filters ? JSON.stringify(filters) : undefined,
  });
}

/**
 * ========== SUBSCRIPTION REVENUE ENDPOINTS ==========
 */

/**
 * Fetch subscription revenue metrics
 * POST /subscription_revenue/metrics?level={level}
 *
 * @param level - overall | bu | product | sub_product
 * @param extraDimensions - month | country | product_item | quarter
 * @param extraMetrics - total_revenue | total_customer | total_product | total_subproduct | total_product_item | average_revenue
 * @param filters - Optional filters in request body
 */
export async function fetchRevenueMetrics(
  level: string,
  extraDimensions?: string[],
  extraMetrics?: string[],
  filters?: RevenueMetricsRequest
): Promise<RevenueMetricsResponse[]> {
  console.log('[fetchRevenueMetrics] Called with:', { level, extraDimensions, extraMetrics, filters });

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  if (extraDimensions && extraDimensions.length > 0) {
    extraDimensions.forEach(dim => queryParams.append('extra_dimensions', dim));
  }

  if (extraMetrics && extraMetrics.length > 0) {
    extraMetrics.forEach(metric => queryParams.append('extra_metrics', metric));
  }

  const url = `/subscription_revenue/metrics?${queryParams.toString()}`;
  const body = filters ? JSON.stringify(filters) : '{}';

  console.log('[fetchRevenueMetrics] 📡 API Call Details:');
  console.log('  URL:', apiConfig.baseUrl + url);
  console.log('  Method: POST');
  console.log('  Body:', body);
  console.log('  Filters:', filters);

  const result = await apiFetch<RevenueMetricsResponse[]>(url, {
    method: 'POST',
    body: body,
  });

  console.log('[fetchRevenueMetrics] ✅ Received:', result.length, 'items');
  if (result.length === 0) {
    console.warn('[fetchRevenueMetrics] ⚠️ WARNING: API returned empty array!');
    console.warn('  This could mean:');
    console.warn('  1. Database has no data for level:', level);
    console.warn('  2. Filters are excluding all results:', filters);
    console.warn('  3. Backend query returned no rows');
  }

  return result;
}

/**
 * ========== CHURN ANALYSIS ENDPOINTS ==========
 */

/**
 * Fetch churn analysis metrics
 * POST /analytics/churn
 */
export async function fetchChurnAnalysis(
  request: ChurnAnalysisRequest
): Promise<ChurnAnalysisResponse[]> {
  if (apiConfig.useMockData) {
    console.warn('Using mock data for churn analysis');
    return [];
  }

  return apiFetch<ChurnAnalysisResponse[]>('/analytics/churn', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

/**
 * ========== DIMENSION ENDPOINTS ==========
 */

/**
 * Fetch all geographies
 * GET /dim/geography
 */
export async function fetchGeographies(): Promise<GeographyDimension[]> {
  if (apiConfig.useMockData) {
    console.warn('Using mock data for geographies');
    return [];
  }

  return apiFetch<GeographyDimension[]>('/dim/geography');
}

/**
 * Fetch all business units from dimension table
 * GET /dim/bu
 */
export async function fetchBUDimensions(): Promise<BUDimension[]> {
  console.log('[fetchBUDimensions] Fetching BU dimensions...');

  const response = await apiFetch<BUDimensionResponse>('/dim/bu');
  console.log('[fetchBUDimensions] Response:', response);

  return response.data || [];
}
