/**
 * useSubProductChurnData Hook
 *
 * Specialized hook for sub-product-level churn metrics
 * Uses unified useChurnData with sub-product filtering
 *
 * @param productName - Product name
 * @param subProductName - Sub-product name
 * @returns ChurnDataResult with churn metrics for the sub-product
 */

import { useChurnData } from './useChurnData';
import type { ChurnDataResult } from './useChurnData';

export function useSubProductChurnData(
  productName: string | null,
  subProductName: string | null
): ChurnDataResult {
  return useChurnData({ productName, subProductName });
}

export default useSubProductChurnData;
