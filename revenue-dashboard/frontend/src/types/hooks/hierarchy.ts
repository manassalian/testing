/**
 * Hierarchy Hook Return Types
 *
 * Interfaces that define what hierarchy/navigation hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 */

import type { Division, BusinessUnit, Product, SubProduct, ProductItem } from '../domain/hierarchy';

/**
 * Return type for useDivisions hook
 */
export interface UseDivisionsResult {
  data: Division[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useBusinessUnits hook
 */
export interface UseBusinessUnitsResult {
  data: BusinessUnit[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useBUsInDivision hook
 */
export interface UseBUsInDivisionResult {
  data: Array<{
    buId: string;
    buName: string;
    totalCustomers: number;
    churnedCustomers: number;
    churnRate: number;
  }>;
  isLoading: boolean;
  churnLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useProducts hook
 */
export interface UseProductsResult {
  data: Product[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useProductsInBU hook
 */
export interface UseProductsInBUResult {
  data: Array<{
    productKey: string;
    productName: string;
    churnRate: number;
    riskScore: number;
  }>;
  isLoading: boolean;
  churnLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useProductItems hook
 */
export interface UseProductItemsResult {
  data: ProductItem[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useProductRevenueInBU hook
 */
export interface UseProductRevenueInBUResult {
  data: Array<{
    productKey: string;
    productName: string;
    revenue: number;
    totalCustomers: number;
    churnedCustomers?: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useHierarchyNavigation hook
 */
export interface UseHierarchyNavigationResult {
  currentLevel: string;
  breadcrumb: Array<{ level: string; label: string; id: string }>;
  canDrillDown: boolean;
  canDrillUp: boolean;
  navigate: (direction: 'up' | 'down', target: string) => void;
}
