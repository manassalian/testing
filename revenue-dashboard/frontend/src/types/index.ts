/**
 * Frontend Types Barrel Export
 *
 * Central export point for all frontend types organized by domain and layer
 *
 * Type Organization Layers:
 * 1. API Layer (types/api/) - Normalized API responses (camelCase)
 * 2. Domain Layer (types/domain/) - Business logic types (camelCase)
 * 3. Hook Layer (types/hooks/) - Hook return types (Result/Data suffix)
 * 4. UI Layer (types/ui/) - Reusable UI component prop types
 * 5. Legacy (types/models/) - Deprecated, use domain types instead
 *
 * Import Guidelines:
 * - Components: Use types from domain/ (business types)
 * - Hooks: Define return types from hooks/ and use domain types
 * - Services: Use api/ types for API contracts
 * - UI Components: Use types from ui/ for shared prop interfaces
 *
 * Naming Conventions:
 * - Domain types: No suffix (e.g., ChurnMetrics, RevenueMetrics)
 * - Hook return types: Result/Data suffix (e.g., UseChurnDataResult)
 * - API types: ApiResponse suffix (e.g., ChurnMetricApiResponse)
 * - Component props: Props suffix (defined inline, not exported)
 *
 * See also:
 * - @/services/types/ for backend API types (snake_case)
 * - TYPE_ORGANIZATION_STRATEGY.md for comprehensive architecture
 * - PHASE1_TYPE_AUDIT.md for current inventory and migration status
 */

// Export API-normalized types (camelCase versions of backend types)
export * from './api';

// Export domain types (business logic types)
// Note: Selective exports to avoid duplicate symbols (BreadcrumbItem, BusinessUnit, Customer, Product)
// These are defined in hierarchy and customer modules but also have legacy definitions
// Prefer importing from specific domain modules instead
export * from './domain/churn';
export * from './domain/revenue';
export * from './domain/risk';
export * from './domain/support';
export * from './domain/filters';
// Hierarchy and customer are available but may have name conflicts - import directly
// export * from './domain/hierarchy';
// export * from './domain/customer';

// Export hook return types
export * from './hooks';

// Export reusable UI component types
export * from './ui';

// Legacy exports - DEPRECATED, use domain types instead
export * from './models';
