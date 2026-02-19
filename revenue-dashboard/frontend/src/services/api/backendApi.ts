/**
 * Backend API Service
 *
 * Service functions for real backend endpoints:
 * - Support Case metrics
 * - Subscription Revenue metrics
 * - Churn Analysis
 * - Dimension tables (BU, Geography, Product)
 * - Data Export
 */

import { apiConfig, apiFetch, ApiError } from './client';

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
  ProductItemName?: string[];         // Product item level filter
  SubProductName?: string[];          // Sub-product level filter
  MainProductName?: string[];         // Main product level filter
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
  product_item_name?: string[];
  country_code?: string[];
}

export interface RevenueMetricsResponse {
  // Level fields (present based on level and extra_dimensions)
  month?: string;
  date_key?: number;
  quarter?: string;
  country?: string;
  country_code?: string;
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
export interface ChurnFilter {
  Month?: number[];  // [startMonth, endMonth] for SQL BETWEEN
  Business_Unit?: string[];
  Customer_Country_Code?: string[];
  Main_Product_Name?: string[];
  Sub_Product_Name?: string[];
  Product_Item_Name?: string[];
  Churn_Status?: string[];
  Churn_Month?: number[];
}

export interface ChurnMetricResponse {
  churned_customers: number;
  active_customers: number;
  total_customers: number;
  churn_rate_percent: number;
  active_customer_percent: number;
  // Dynamic level fields (optional)
  business_unit?: string;
  main_product?: string;
  sub_product?: string;
  product_item?: string;
  country_code?: string;
  // Extra dimensions (optional)
  churn_month?: number;  // YYYYMM format
  churn_status?: string;  // "Churned" | "Active"
}

export interface ChurnTimelineResponse {
  churn_month: number;          // YYYYMM format
  churned_count: number;
  active_count: number;
  churn_rate_percent: number;
}

/**
 * Risk Analysis Types
 */
export interface RiskBucketFilter {
  Month?: number[];                   // 2-element array for BETWEEN query: [startMonth, endMonth] (e.g., [202507, 202512])
  Business_Unit?: string[];
  Customer_Country_Code?: string[];
  Customer?: string[];
  Main_Product_Name?: string[];
  Sub_Product_Name?: string[];
  Product_Item_Name?: string[];
  Risk_Score_Category?: string[];     // e.g., ["High", "Medium", "Low"]
}

export interface RiskBucketResponse {
  risk_score_category: string;        // "High" | "Medium" | "Low"
  customer_count: number;             // Number of customers in this risk bucket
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

export interface DateDimension {
  date_key: number;  // YYYYMM format (e.g., 202601)
  year: number;
  month: number;
  quarter: number;
}

export interface ProductDimension {
  product_key: string;
  product_name: string;         // Main product
  sub_product_name: string;     // Sub product
  product_item_name: string;    // Product item
}

/**
 * ========== SUPPORT CASE ENDPOINTS ==========
 */

/**
 * Fetch support case metrics with level and grouping
 * POST /support_case/metric-report
 *
 * @param level - overall | bu | product | sub_product | product_item
 * @param metricName - status | contact_channel | case_type | opened_yyyymm (optional)
 * @param extraDimensions - Additional dimensions to group by (e.g., ['status'] when grouping by opened_yyyymm)
 * @param filters - Filter criteria (optional)
 */
export async function fetchSupportCaseMetrics(
  level: string,
  metricName?: string | null,
  extraDimensions?: string[],
  filters?: CaseStatusFilter
): Promise<CaseMetricResponse[]> {
  console.log('[fetchSupportCaseMetrics] Called with:', { level, metricName, extraDimensions, filters });
  console.log('[fetchSupportCaseMetrics] useMockData:', apiConfig.useMockData);
  console.log('[fetchSupportCaseMetrics] baseUrl:', apiConfig.baseUrl);

  // REMOVED MOCK DATA CHECK - Always call real API
  const queryParams = new URLSearchParams();
  queryParams.append('level', level);
  if (metricName) {
    queryParams.append('metric_name', metricName);
  }
  if (extraDimensions && extraDimensions.length > 0) {
    extraDimensions.forEach(dim => queryParams.append('extra_dimensions', dim));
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
 * Fetch churn metrics with dynamic grouping
 * POST /analytics/churn?level={level}
 *
 * @param level - overall | business_unit | main_product | sub_product | product_item
 * @param extraDimensions - Additional dimensions to group by (e.g., ['churn_month'], ['churn_status'])
 * @param filters - Optional filters (Month, Business_Unit, etc.)
 */
export async function fetchChurnMetrics(
  level: string,
  extraDimensions?: string[],
  filters?: ChurnFilter
): Promise<ChurnMetricResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] Called with:', { level, extraDimensions, filters });
  }

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  const url = `/analytics/churn?${queryParams.toString()}`;

  // Build request body matching ChurnRequest schema
  const requestBody: any = {
    extra_dimensions: extraDimensions || [],
    filters: filters || null,
  };

  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchChurnMetrics] Request body:', requestBody);
  }

  const result = await apiFetch<ChurnMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(requestBody),  // Always send body to match ChurnRequest schema
  });

  if (import.meta.env.DEV) {
    console.log('[fetchChurnMetrics] ✅ Received:', result.length, 'records');
  }

  return result;
}

/**
 * Fetch monthly churn rate timeline
 * POST /analytics/churn/rate/timeline?level={level}
 *
 * @param level - overall | business_unit | main_product | sub_product | product_item
 * @param filters - Optional filters (Month, Business_Unit, etc.)
 */
export async function fetchChurnTimeline(
  level: string,
  filters?: ChurnFilter
): Promise<ChurnTimelineResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] Called with:', { level, filters });
  }

  const queryParams = new URLSearchParams();
  queryParams.append('level', level);

  const url = `/analytics/churn/rate/timeline?${queryParams.toString()}`;

  const body = filters ? JSON.stringify(filters) : '{}';

  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchChurnTimeline] Body:', body);
  }

  const result = await apiFetch<ChurnTimelineResponse[]>(url, {
    method: 'POST',
    body: body,
  });

  if (import.meta.env.DEV) {
    console.log('[fetchChurnTimeline] ✅ Received:', result.length, 'months');
  }

  return result;
}

/**
 * ========== RISK ANALYSIS ENDPOINTS ==========
 */

/**
 * Fetch risk bucket aggregation (High, Medium, Low customer counts)
 * POST /risk-analysis/risk-bucket
 *
 * @param filters - Optional filters (Product_Item_Name, Month, etc.)
 */
export async function fetchRiskBucket(
  filters?: RiskBucketFilter
): Promise<RiskBucketResponse[]> {
  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] Called with filters:', filters);
  }

  const url = '/risk-analysis/risk-bucket';

  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] 📡 API Call:', apiConfig.baseUrl + url);
    console.log('[fetchRiskBucket] Request body:', filters);
  }

  const result = await apiFetch<RiskBucketResponse[]>(url, {
    method: 'POST',
    body: filters ? JSON.stringify(filters) : '{}',
  });

  if (import.meta.env.DEV) {
    console.log('[fetchRiskBucket] ✅ Received:', result.length, 'risk buckets');
  }

  return result;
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
 * GET /dim/bu-eg
 */
export async function fetchBUDimensions(): Promise<BUDimension[]> {
  console.log('[fetchBUDimensions] Fetching BU dimensions...');

  const response = await apiFetch<BUDimensionResponse>('/dim/bu-eg');
  console.log('[fetchBUDimensions] Response:', response);

  return response.data || [];
}

/**
 * Fetch distinct business units from dataset (for BU selection)
 * GET /dim/bu-dataset
 * Returns: Array of { bu_id, bu_name } from fact table
 */
export async function fetchDistinctBusinessUnits(): Promise<BUDimension[]> {
  console.log('[fetchDistinctBusinessUnits] Fetching distinct BUs from dataset...');

  const response = await apiFetch<BUDimension[]>('/dim/bu-dataset');
  console.log('[fetchDistinctBusinessUnits] ✅ Received:', response.length, 'business units');

  return response || [];
}

/**
 * Fetch all available dates from dimension table
 * GET /dim/dates
 */
export async function fetchDateDimensions(): Promise<DateDimension[]> {
  console.log('[fetchDateDimensions] Fetching date dimensions...');

  const response = await apiFetch<DateDimension[]>('/dim/dates');
  console.log('[fetchDateDimensions] Response:', response);

  return response || [];
}


/**
 * Fetch products associated with a specific Business Unit (BU)
 * GET /dim/product/bu/{bu_id}
 */
export async function fetchProductsByBU(buId: string): Promise<ProductDimension[]> {
  console.log(`[fetchProductsByBU] Fetching products for BU: ${buId}...`);

  const response = await apiFetch<any>(`/dim/product/bu/${buId}`);
  console.log(`[fetchProductsByBU] ✅ Received ${response.data?.length || 0} products`);

  // Transform backend response (ResponseModel) to ProductDimension array
  // The backend returns { status, message, data: [...] }
  return response.data || [];
}

/**
 * Risk Predictions Types (snake_case - matches backend)
 */
export interface RiskPredictionFilter {
  business_unit?: string[];
  main_product_name?: string[];
  sub_product_name?: string[];
  product_item_name?: string[];
  country?: string[];
  offset?: number;
  limit?: number;
}

export interface RiskPredictionItem {
  Business_Unit: string;
  Main_Product_Name: string;
  Sub_Product_Name: string;
  Product_Item_Name: string;
  Risk_Score_Category: string;
  Customer_Country_Code: string;
  Customer: string;
  Customer_Name: string;
  Churn_Probability: number;
}

export interface RiskPredictionResponse {
  total: number;
  items: RiskPredictionItem[];
}

/**
 * Fetch paginated risk predictions with filters
 * POST /risk-analysis/risk-predictions/paginated
 *
 * Features:
 * - Returns distinct churn prediction records
 * - Supports multiple filter values per field
 * - Offset-based pagination
 */
export async function fetchRiskPredictions(filters: RiskPredictionFilter): Promise<RiskPredictionResponse> {
  console.log('[fetchRiskPredictions] Fetching risk predictions with filters:', filters);

  const response = await apiFetch<RiskPredictionResponse>(
    '/risk-analysis/risk-predictions/paginated',
    {
      method: 'POST',
      body: JSON.stringify(filters)
    }
  );

  console.log('[fetchRiskPredictions] ✅ Received:', response.total, 'total records,', response.items.length, 'items');
  return response;
}

/**
 * ========== EXPORT ENDPOINTS ==========
 */

/**
 * Export table data as CSV
 * POST /export/export_table
 *
 * @param data - Array of objects to export (each object represents a row)
 * @param fileName - Name of the CSV file (e.g., "report.csv")
 * @param randomStr - Optional tracking identifier
 * @returns Blob - CSV file as a downloadable blob
 */
export async function exportTableData(
  data: Record<string, any>[] | Record<string, any>,
  fileName: string,
  randomStr?: string
): Promise<Blob> {
  console.log('[exportTableData] Exporting data:', { fileName, recordCount: Array.isArray(data) ? data.length : 1 });

  try {
    // Get JWT token from localStorage
    const token = localStorage.getItem('auth_token');

    const url = `${apiConfig.baseUrl}/export/export_table`;
    console.log('[exportTableData] Making request to:', url);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        data,
        file_name: fileName,
        random_str: randomStr,
      }),
    });

    console.log('[exportTableData] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[exportTableData] Error response:', errorText);
      throw new ApiError(
        `Export failed: ${response.statusText}`,
        response.status,
        '/export/export_table'
      );
    }

    const blob = await response.blob();
    console.log('[exportTableData] ✅ CSV file generated:', fileName);
    return blob;
  } catch (error) {
    console.error('[exportTableData] Error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Export error: ${error}`, undefined, '/export/export_table');
  }
}
