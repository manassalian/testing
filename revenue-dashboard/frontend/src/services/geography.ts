/**
 * Geography Service
 * API functions for Geography operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/geography - Get all geographies
 * - GET /api/v1/dim/geography/{country_code} - Get geography by country code
 * - POST /api/v1/dim/geography - Create new geography
 * - DELETE /api/v1/dim/geography/{country_code} - Delete geography
 */

import { apiFetch } from './api/client';
import type {
  ApiResponse,
  Geography,
  GeographyCreate,
} from './types/api';

/**
 * Get all geographies
 * 
 * GET /api/v1/dim/geography
 * 
 * @returns Promise<Geography[]> - Array of all geography records
 * 
 * @example
 * ```typescript
 * const geographies = await getAllGeographies();
 * ```
 */
export async function getAllGeographies(): Promise<Geography[]> {
  const response = await apiFetch<ApiResponse<Geography[]>>('/dim/geography');
  return response.data || [];
}

/**
 * Get geography by country code
 * 
 * GET /api/v1/dim/geography/{country_code}
 * 
 * @param countryCode - Country code (e.g., ISO country code)
 * @returns Promise<Geography> - Geography details
 * 
 * @example
 * ```typescript
 * const geo = await getGeographyByCode('US');
 * ```
 */
export async function getGeographyByCode(countryCode: string): Promise<Geography> {
  const response = await apiFetch<ApiResponse<Geography>>(
    `/dim/geography/${countryCode}`
  );
  if (!response.data) {
    throw new Error(`Geography ${countryCode} not found`);
  }
  return response.data;
}

/**
 * Create a new geography
 * 
 * POST /api/v1/dim/geography
 * 
 * @param geographyData - Geography creation data
 * @returns Promise<Geography> - Created geography record
 * 
 * @example
 * ```typescript
 * const geo = await createGeography({
 *   country_code: 'US',
 *   country: 'United States'
 * });
 * ```
 */
export async function createGeography(
  geographyData: GeographyCreate
): Promise<Geography> {
  const response = await apiFetch<ApiResponse<Geography>>('/dim/geography', {
    method: 'POST',
    body: JSON.stringify(geographyData),
  });
  if (!response.data) {
    throw new Error('Failed to create geography');
  }
  return response.data;
}

/**
 * Delete a geography
 *
 * DELETE /api/v1/dim/geography/{country_code}
 *
 * @param countryCode - Country code to delete
 * @returns Promise<void>
 *
 * @example
 * ```typescript
 * await deleteGeography('US');
 * ```
 */
export async function deleteGeography(countryCode: string): Promise<void> {
  await apiFetch<ApiResponse>(`/dim/geography/${countryCode}`, {
    method: 'DELETE',
  });
}

/**
 * Geographic Report Request for customer counts by geography
 * Uses two-level deduplication query on MVSubscriptionUserBase
 */
export interface GeographicReportRequest {
  group_by: 'country' | 'country_division' | 'country_bu' | 'country_main_product' | 'country_sub_product' | 'country_product_item';
  month_from?: number;  // YYYYMM format (e.g., 202507)
  month_to?: number;    // YYYYMM format (e.g., 202512)
  division?: string;
  bu?: string;
  product?: string;
  product_item?: string;
}

/**
 * Geographic Report Response row with customer counts
 */
export interface GeographicReportRow {
  Customer_Country_Code?: string;
  Division?: string;
  Business_Unit?: string;
  Main_Product_Name?: string;
  Sub_Product_Name?: string;
  Product_Item_Name?: string;
  customer_count: number;
}

/**
 * Fetch geographic customer report - accurate customer counts grouped by geography
 *
 * POST /dim/customer/report
 *
 * Returns customer counts using two-level deduplication on MVSubscriptionUserBase,
 * providing accurate subscription-based customer counts at all hierarchy levels.
 *
 * @param request - Geographic report request with filters
 * @returns Promise<GeographicReportRow[]> - Array of customer count records by country
 *
 * @example
 * ```typescript
 * const customerCounts = await fetchGeographicCustomerReport({
 *   group_by: 'country',
 *   month_from: 202507,
 *   month_to: 202512,
 *   bu: 'Engineering'
 * });
 * ```
 */
export async function fetchGeographicCustomerReport(
  request: GeographicReportRequest
): Promise<GeographicReportRow[]> {
  return await apiFetch<GeographicReportRow[]>('/dim/customer/report', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}
