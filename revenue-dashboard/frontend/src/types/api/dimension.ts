/**
 * Dimension API Types (Normalized to camelCase)
 *
 * These types represent API responses from the dimension/reference data backend.
 * Backend types (snake_case) are in @/services/types/dimension.ts
 * Mappers transform backend responses to these frontend types.
 *
 * Purpose: Serve as the contract between services layer and hooks
 * Consumer: Hooks for dimension/hierarchy data
 * Related Frontend Types: @/types/domain/hierarchy.ts (business logic types)
 */

/**
 * Division API response (normalized)
 * Backend: Division (snake_case)
 * Used by: Division selection and navigation
 */
export interface DivisionApiResponse {
  divId: string;
  divisionName: string;
  isActive?: boolean;
}

/**
 * Business Unit API response (normalized)
 * Backend: BUDimension (snake_case)
 * Used by: BU selection and drill-down
 */
export interface BusinessUnitApiResponse {
  buId: string;
  buName?: string;
  divId?: string;
  divisionName?: string;
  isActive?: boolean;
}

/**
 * Product API response (normalized)
 * Backend: ProductDimension (snake_case)
 * Used by: Product selection and hierarchy navigation
 */
export interface ProductApiResponse {
  productKey: string;
  productName?: string;
  subProductName?: string;
  productItemName?: string;
  isActive?: boolean;
}

/**
 * Product Item API response (normalized)
 * Backend: ProductItemDimensionData (snake_case)
 * Used by: Product item selection and navigation
 */
export interface ProductItemApiResponse {
  productName?: string;
  productItemName?: string;
  productKey?: string;
  isActive?: boolean;
}

/**
 * Date Dimension API response (normalized)
 * Backend: DateDimension (snake_case)
 * Used by: Date range selection and filtering
 */
export interface DateDimensionApiResponse {
  dateKey: number; // YYYYMMDD format
  year: number;
  month: number;
  quarter: number;
  dayOfWeek?: string;
  isWeekend?: boolean;
}

/**
 * Geography/Country API response (normalized)
 * Backend: Geography (snake_case)
 * Used by: Country selection and geographic filtering
 */
export interface GeographyApiResponse {
  countryCode: string;
  country?: string;
  region?: string;
  isActive?: boolean;
}

/**
 * Paginated dimension data API response
 * Used by: API endpoints returning dimension data lists
 */
export interface PaginatedDimensionResponse<T = any> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}
