/**
 * useProductChurnData Hook
 *
 * Specialized hook for product-level churn metrics
 * Uses unified useChurnData with product filtering
 *
 * @param productName - Product name
 * @returns ChurnDataResult with churn metrics for the product
 */

import { useChurnData } from './useChurnData';
import type { ChurnDataResult } from './useChurnData';

export function useProductChurnData(productName: string | null): ChurnDataResult {
  return useChurnData({ productName });
}

export default useProductChurnData;
