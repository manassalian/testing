/**
 * Business Unit Service
 * API functions for Business Unit (BU) operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/bu-eg - Get all business units
 * - GET /api/v1/dim/bu-dataset - Get distinct business units from dataset
 * - GET /api/v1/dim/bu/{bu_id} - Get business unit by ID
 * - POST /api/v1/dim/bu - Create new business unit
 * - DELETE /api/v1/dim/delete/{bu_id} - Delete business unit
 * - GET /api/v1/dim/bu/by-division/{division_id} - Get BUs by division
 */

import { apiFetch } from './api/client';
import type {
  ApiResponse,
  BusinessUnit,
  BusinessUnitCreate,
  BUResponse,
} from './types/api';

/**
 * Get all business units from dimension table
 * 
 * GET /api/v1/dim/bu-eg
 * 
 * @returns Promise<BusinessUnit[]> - Array of all business units
 * 
 * @example
 * ```typescript
 * const bus = await getAllBusinessUnits();
 * console.log(`Found ${bus.length} business units`);
 * ```
 */
export async function getAllBusinessUnits(): Promise<BusinessUnit[]> {
  const response = await apiFetch<ApiResponse<BusinessUnit[]>>('/api/v1/dim/bu-eg');
  return response.data || [];
}

/**
 * Get distinct business units from fact dataset
 * 
 * GET /api/v1/dim/bu-dataset
 * 
 * Returns unique BU values used in the dataset (from FactCustomerProductBU).
 * Useful for filtering/selection dropdowns.
 * 
 * @returns Promise<BUResponse[]> - Array of distinct business units
 * 
 * @example
 * ```typescript
 * const distinctBus = await getDistinctBusinessUnits();
 * // Use for dropdown options
 * ```
 */
export async function getDistinctBusinessUnits(): Promise<BUResponse[]> {
  return apiFetch<BUResponse[]>('/api/v1/dim/bu-dataset');
}

/**
 * Get business unit by ID
 * 
 * GET /api/v1/dim/bu/{bu_id}
 * 
 * @param buId - Business Unit ID
 * @returns Promise<BusinessUnit> - Business unit details
 * 
 * @example
 * ```typescript
 * const bu = await getBusinessUnitById('BU001');
 * console.log(bu.bu_name);
 * ```
 */
export async function getBusinessUnitById(buId: string): Promise<BusinessUnit> {
  const response = await apiFetch<ApiResponse<BusinessUnit>>(`/api/v1/dim/bu/${buId}`);
  if (!response.data) {
    throw new Error(`Business Unit ${buId} not found`);
  }
  return response.data;
}

/**
 * Create a new business unit
 * 
 * POST /api/v1/dim/bu
 * 
 * @param buData - Business unit creation data
 * @returns Promise<{ bu_id: string }> - Created BU ID
 * 
 * @example
 * ```typescript
 * const result = await createBusinessUnit({
 *   bu_id: 'BU001',
 *   div_id: 'DIV001',
 *   bu_name: 'Retail Business Unit'
 * });
 * ```
 */
export async function createBusinessUnit(
  buData: BusinessUnitCreate
): Promise<{ bu_id: string }> {
  const response = await apiFetch<ApiResponse<{ bu_id: string }>>('/api/v1/dim/bu', {
    method: 'POST',
    body: JSON.stringify(buData),
  });
  if (!response.data) {
    throw new Error('Failed to create business unit');
  }
  return response.data;
}

/**
 * Delete a business unit
 * 
 * DELETE /api/v1/dim/delete/{bu_id}
 * 
 * @param buId - Business Unit ID to delete
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * await deleteBusinessUnit('BU001');
 * ```
 */
export async function deleteBusinessUnit(buId: string): Promise<void> {
  await apiFetch<ApiResponse>(`/api/v1/dim/delete/${buId}`, {
    method: 'DELETE',
  });
}

/**
 * Get business units by division ID
 * 
 * GET /api/v1/dim/bu/by-division/{division_id}
 * 
 * @param divisionId - Division ID
 * @returns Promise<BusinessUnit[]> - Array of business units under the division
 * 
 * @example
 * ```typescript
 * const bus = await getBusinessUnitsByDivision('DIV001');
 * ```
 */
export async function getBusinessUnitsByDivision(
  divisionId: string
): Promise<BusinessUnit[]> {
  const response = await apiFetch<ApiResponse<BusinessUnit[]>>(
    `/api/v1/dim/bu/by-division/${divisionId}`
  );
  return response.data || [];
}
