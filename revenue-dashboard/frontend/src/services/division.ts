/**
 * Division Service
 * API functions for Division operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/division - Get all divisions
 * - GET /api/v1/dim/division/{div_id} - Get division by ID
 * - POST /api/v1/dim/division - Create new division
 * - DELETE /api/v1/dim/division/{div_id} - Delete division
 */

import { apiFetch } from './api/client';
import type { ApiResponse } from './types/api';
import type { Division, DivisionCreate } from './types/dimension';

/**
 * Get all divisions
 * 
 * GET /api/v1/dim/division
 * 
 * @returns Promise<Division[]> - Array of all division records
 * 
 * @example
 * ```typescript
 * const divisions = await getAllDivisions();
 * ```
 */
export async function getAllDivisions(): Promise<Division[]> {
  const response = await apiFetch<ApiResponse<Division[]>>('/dim/division');
  return response.data || [];
}

/**
 * Get division by ID
 * 
 * GET /api/v1/dim/division/{div_id}
 * 
 * @param divId - Division ID
 * @returns Promise<Division> - Division details
 * 
 * @example
 * ```typescript
 * const division = await getDivisionById('DIV001');
 * ```
 */
export async function getDivisionById(divId: string): Promise<Division> {
  const response = await apiFetch<ApiResponse<Division>>(
    `/dim/division/${divId}`
  );
  if (!response.data) {
    throw new Error(`Division ${divId} not found`);
  }
  return response.data;
}

/**
 * Create a new division
 * 
 * POST /api/v1/dim/division
 * 
 * @param divisionData - Division creation data
 * @returns Promise<{ div_id: string }> - Created division ID
 * 
 * @example
 * ```typescript
 * const result = await createDivision({
 *   div_id: 'DIV001',
 *   division_name: 'Enterprise Division'
 * });
 * ```
 */
export async function createDivision(
  divisionData: DivisionCreate
): Promise<{ div_id: string }> {
  const response = await apiFetch<ApiResponse<{ div_id: string }>>(
    '/dim/division',
    {
      method: 'POST',
      body: JSON.stringify(divisionData),
    }
  );
  if (!response.data) {
    throw new Error('Failed to create division');
  }
  return response.data;
}

/**
 * Delete a division
 * 
 * DELETE /api/v1/dim/division/{div_id}
 * 
 * @param divId - Division ID to delete
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * await deleteDivision('DIV001');
 * ```
 */
export async function deleteDivision(divId: string): Promise<void> {
  await apiFetch<ApiResponse>(`/dim/division/${divId}`, {
    method: 'DELETE',
  });
}
