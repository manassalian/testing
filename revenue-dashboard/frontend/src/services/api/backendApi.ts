/**
 * Backend API Service — Re-export barrel
 *
 * All implementations have moved to domain-specific service files.
 * This file re-exports everything for backward compatibility.
 */

export * from '../types/support';
export * from '../types/revenue';
export * from '../types/churn';
export * from '../types/risk';
export * from '../types/dimension';
export * from '../support';
export * from '../revenue';
export * from '../churn';
export * from '../risk';
// Note: types are already exported from '../types/dimension' above,
// only export service functions from '../dimension'
export {
  fetchGeographies,
  fetchBUDimensions,
  fetchDistinctBusinessUnits,
  fetchDateDimensions,
  fetchDistinctProducts,
  fetchProductItems,
  fetchProductsByBU,
  fetchActiveDivisions,
} from '../dimension';
export * from '../customer';
export * from '../export';
