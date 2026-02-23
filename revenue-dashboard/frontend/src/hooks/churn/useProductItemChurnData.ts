/**
 * useProductItemChurnData Hook
 *
 * Specialized hook for product item-level churn metrics
 * Uses unified useChurnData with product item filtering
 *
 * @param productName - Product name
 * @param subProductName - Sub-product name
 * @param productItemName - Product item name
 * @returns ChurnDataResult with churn metrics for the product item
 */

import { useChurnData } from './useChurnData';
import type { ChurnDataResult } from './useChurnData';

export function useProductItemChurnData(
  productName: string | null,
  subProductName: string | null,
  productItemName: string | null
): ChurnDataResult {
  return useChurnData({ productName, subProductName, productItemName });
}

export default useProductItemChurnData;
