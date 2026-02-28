/**
 * Frontend API Types Barrel Export
 *
 * Normalized API response types in camelCase
 * Backend types in services/types/ use snake_case
 * These types represent the contract between services and hooks
 *
 * Import pattern:
 * - Frontend hooks: use types from @/types/api/[domain]
 * - Components: import from hooks, not from here
 */

export * from './churn';
export * from './revenue';
export * from './risk';
export * from './support';
export * from './dimension';
