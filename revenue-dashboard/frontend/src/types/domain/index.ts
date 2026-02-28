/**
 * Frontend Domain Types Barrel Export
 *
 * Business logic and domain-specific types in camelCase
 * These types represent the frontend's understanding of the business domain
 * Transformed from API types via mappers
 *
 * Import pattern:
 * - Components: use types from @/types/domain/[domain]
 * - Hooks: transform API types to domain types
 * - Services: do not depend on domain types (service layer stays generic)
 */

export * from './churn';
export * from './revenue';
export * from './risk';
export * from './support';
export * from './hierarchy';
export * from './customer';
export * from './filters';
