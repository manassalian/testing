/**
 * Custom Hooks Index
 * Central export point for all custom hooks
 * Re-exports from domain subdirectories for backward compatibility
 */

// Domain subdirectory exports
export * from './revenue';
export * from './support';
export * from './churn';
export * from './risk';
export * from './customer';
export * from './kpi';
export * from './hierarchy';

// Utility hooks (remain at root level)
export * from './useAuthenticatedQuery';
export * from './useApi';

// Types re-export (backward compatibility)
export * from '../types/domain/revenue';
