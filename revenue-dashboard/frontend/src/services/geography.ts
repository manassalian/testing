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
  const response = await apiFetch<ApiResponse<Geography[]>>('/api/v1/dim/geography');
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
    `/api/v1/dim/geography/${countryCode}`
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
  const response = await apiFetch<ApiResponse<Geography>>('/api/v1/dim/geography', {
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
  await apiFetch<ApiResponse>(`/api/v1/dim/geography/${countryCode}`, {
    method: 'DELETE',
  });
}
