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
 * Product dimension object from API
 */
export interface ProductDimensionData {
  product_key: string;
  product_name: string;
  sub_product_name?: string;
  product_item_name?: string;
}

/**
 * Product Item dimension object from API
 */
export interface ProductItemDimensionData {
  product_item_name: string;
  product_name?: string;
  [key: string]: any;
}

/**
 * Fetch all distinct products
 * GET /dim/products
 */
export async function fetchDistinctProducts(): Promise<ProductDimensionData[]> {
  console.log('[fetchDistinctProducts] Fetching distinct products...');

  const response = await apiFetch<ProductDimensionData[]>('/dim/products');
  console.log('[fetchDistinctProducts] ✅ Received', response?.length || 0, 'products');

  return response || [];
}

/**
 * Fetch product items (optionally filtered by product)
 * GET /dim/product/items
 * @param product - Optional: Filter by specific product name
 */
export async function fetchProductItems(product?: string): Promise<ProductItemDimensionData[]> {
  console.log('[fetchProductItems] Fetching product items...', { product });

  const url = product
    ? `/dim/product/items?${new URLSearchParams({ product }).toString()}`
    : '/dim/product/items';

  const response = await apiFetch<ProductItemDimensionData[]>(url);
  console.log('[fetchProductItems] ✅ Received', response?.length || 0, 'product items');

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
