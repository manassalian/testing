/**
 * Hook Return Types Barrel Export
 *
 * Types that define the return values of custom React hooks
 * Organized by domain to keep hook-specific types together
 *
 * Import pattern:
 * - Hooks: Define return type from this directory
 * - Components: Never import from here directly, use types from hook parameter
 *
 * Convention:
 * - Use suffix "Result" or "Data" for hook return types
 * - Group all return interfaces for related hooks in same file
 * - Include error and loading states in result interfaces
 */

export * from './churn';
export * from './revenue';
export * from './risk';
export * from './support';
export * from './hierarchy';
export * from './customer';
