/**
 * Product Service
 * API functions for Product operations
 * 
 * Endpoints:
 * - GET /api/v1/dim/product - Get paginated products
 * - GET /api/v1/dim/products - Get distinct products from dataset
 * - GET /api/v1/dim/product/items - Get product items by product name
 * - GET /api/v1/dim/product/{product_key} - Get product by UUID
 * - POST /api/v1/dim/product - Create new product
 * - DELETE /api/v1/dim/product/{product_key} - Delete product
 * - GET /api/v1/dim/product/bu/{bu_id} - Get products by Business Unit
 */

import { apiFetch } from './api/client';
import type {
  ApiResponse,
  PaginatedResponse,
  Product,
  ProductCreate,
  ProductResponse,
  ProductItem,
} from './types/api';

/**
 * Get paginated list of products
 * 
 * GET /api/v1/dim/product?offset=0&limit=50
 * 
 * @param offset - Number of items to skip (default: 0)
 * @param limit - Maximum number of items to return (default: 50, max: 500)
 * @returns Promise<PaginatedResponse<Product>> - Paginated product list
 * 
 * @example
 * ```typescript
 * const result = await getProductsPaginated(0, 50);
 * console.log(`Total: ${result.total}, Items: ${result.items.length}`);
 * ```
 */
export async function getProductsPaginated(
  offset: number = 0,
  limit: number = 50
): Promise<PaginatedResponse<Product>> {
  const response = await apiFetch<ApiResponse<PaginatedResponse<Product>>>(
    `/api/v1/dim/product?offset=${offset}&limit=${limit}`
  );
  if (!response.data) {
    throw new Error('Failed to fetch products');
  }
  return response.data;
}

/**
 * Get distinct products from fact dataset
 * 
 * GET /api/v1/dim/products
 * 
 * Returns unique product records derived from fact_customer_product_bu data.
 * Useful for filtering/selection dropdowns.
 * 
 * @returns Promise<ProductResponse[]> - Array of distinct products
 * 
 * @example
 * ```typescript
 * const products = await getDistinctProducts();
 * ```
 */
export async function getDistinctProducts(): Promise<ProductResponse[]> {
  return apiFetch<ProductResponse[]>('/api/v1/dim/products');
}

/**
 * Get product items by product name
 * 
 * GET /api/v1/dim/product/items?product_name={name}
 * 
 * @param productName - Name of the product
 * @returns Promise<ProductItem[]> - Array of product items
 * 
 * @example
 * ```typescript
 * const items = await getProductItems('Internet');
 * ```
 */
export async function getProductItems(
  productName: string
): Promise<ProductItem[]> {
  return apiFetch<ProductItem[]>(
    `/api/v1/dim/product/items?product_name=${encodeURIComponent(productName)}`
  );
}

/**
 * Get product by UUID
 * 
 * GET /api/v1/dim/product/{product_key}
 * 
 * @param productKey - Product UUID
 * @returns Promise<Product> - Product details
 * 
 * @example
 * ```typescript
 * const product = await getProductByKey('123e4567-e89b-12d3-a456-426614174000');
 * ```
 */
export async function getProductByKey(productKey: string): Promise<Product> {
  const response = await apiFetch<ApiResponse<Product>>(
    `/api/v1/dim/product/${productKey}`
  );
  if (!response.data) {
    throw new Error(`Product ${productKey} not found`);
  }
  return response.data;
}

/**
 * Create a new product
 * 
 * POST /api/v1/dim/product
 * 
 * @param productData - Product creation data
 * @returns Promise<{ product_key: string }> - Created product UUID
 * 
 * @example
 * ```typescript
 * const result = await createProduct({
 *   product_name: 'Internet',
 *   sub_product_name: 'Fiber',
 *   is_active: true
 * });
 * ```
 */
export async function createProduct(
  productData: ProductCreate
): Promise<{ product_key: string }> {
  const response = await apiFetch<ApiResponse<{ product_key: string }>>(
    '/api/v1/dim/product',
    {
      method: 'POST',
      body: JSON.stringify(productData),
    }
  );
  if (!response.data) {
    throw new Error('Failed to create product');
  }
  return response.data;
}

/**
 * Delete a product
 * 
 * DELETE /api/v1/dim/product/{product_key}
 * 
 * @param productKey - Product UUID to delete
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * await deleteProduct('123e4567-e89b-12d3-a456-426614174000');
 * ```
 */
export async function deleteProduct(productKey: string): Promise<void> {
  await apiFetch<ApiResponse>(`/api/v1/dim/product/${productKey}`, {
    method: 'DELETE',
  });
}

/**
 * Get products by Business Unit ID
 * 
 * GET /api/v1/dim/product/bu/{bu_id}
 * 
 * @param buId - Business Unit ID
 * @returns Promise<Product[]> - Array of products associated with the BU
 * 
 * @example
 * ```typescript
 * const products = await getProductsByBU('BU001');
 * ```
 */
export async function getProductsByBU(buId: string): Promise<Product[]> {
  const response = await apiFetch<ApiResponse<Product[]>>(
    `/api/v1/dim/product/bu/${buId}`
  );
  return response.data || [];
}
