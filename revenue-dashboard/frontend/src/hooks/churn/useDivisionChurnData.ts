/**
 * useDivisionChurnData Hook
 *
 * Specialized hook for division-level churn metrics
 * Uses unified useChurnData with division filtering
 *
 * @param divisionName - Division name (e.g., "Construction, Property & Infrastructure")
 * @returns ChurnDataResult with churn metrics for the division
 */

import { useChurnData } from './useChurnData';
import type { ChurnDataResult } from './useChurnData';

export function useDivisionChurnData(divisionName: string | null): ChurnDataResult {
  return useChurnData({ divisionName });
}

export default useDivisionChurnData;
