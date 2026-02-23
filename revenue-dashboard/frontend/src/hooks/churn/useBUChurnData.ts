/**
 * useBUChurnData Hook
 *
 * Specialized hook for business unit-level churn metrics
 * Uses unified useChurnData with BU filtering
 *
 * @param buId - Business Unit ID
 * @returns ChurnDataResult with churn metrics for the BU
 */

import { useChurnData } from './useChurnData';
import type { ChurnDataResult } from './useChurnData';

export function useBUChurnData(buId: string | null): ChurnDataResult {
  return useChurnData({ buId });
}

export default useBUChurnData;
