/**
 * Date Service
 * API functions for Date dimension operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/dates - Get all date records
 */

import { apiFetch } from './api/client';
import type { DateDimension } from './types/api';

/**
 * Get all date records from dim_date table
 * 
 * GET /api/v1/dim/dates
 * 
 * Returns all available date records with date_key, year, month, and quarter.
 * Useful for date range selection and filtering.
 * 
 * @returns Promise<DateDimension[]> - Array of all date records
 * 
 * @example
 * ```typescript
 * const dates = await getAllDates();
 * // Filter by year
 * const dates2024 = dates.filter(d => d.year === 2024);
 * ```
 */
export async function getAllDates(): Promise<DateDimension[]> {
  return apiFetch<DateDimension[]>('/api/v1/dim/dates');
}
