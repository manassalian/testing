/**
 * Backend API Types for Support Case Analytics
 * Matches backend API response format (snake_case)
 *
 * NOTE: Type definitions are now in services/types/api.ts
 * Import from there instead to avoid duplication
 */

// Re-export from api.ts to maintain backward compatibility
export type { CaseStatusFilter, CaseMetricResponse } from './api';
