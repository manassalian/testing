/**
 * Dimension Tables Service
 * API functions for dimension data (BU, geography, products, dates)
 */

import { apiConfig, apiFetch } from './api/client';
import type {
  GeographyDimension,
  BUDimension,
  BUDimensionResponse,
  DateDimension,
  ProductDimension,
} from './types/dimension';

export type {
  GeographyDimension,
  BUDimension,
  BUDimensionResponse,
  DateDimension,
  ProductDimension,
};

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

  return response.data || [];
}


/**
 * Fetch all active divisions
 * GET /dim/active
 * Used for customer analysis division filtering
 */
export interface Division {
  div_id: string;
  division_name: string;
}

export async function fetchActiveDivisions(): Promise<Division[]> {
  console.log('[fetchActiveDivisions] Fetching active divisions...');

  const response = await apiFetch<Division[]>('/dim/active');
  console.log('[fetchActiveDivisions] ✅ Received', response?.length || 0, 'divisions');

  return response || [];
}
