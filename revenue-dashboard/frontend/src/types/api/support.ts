/**
 * Support Case API Types (Normalized to camelCase)
 *
 * These types represent API responses from the support case backend.
 * Backend types (snake_case) are in @/services/types/support.ts
 * Mappers transform backend responses to these frontend types.
 *
 * Purpose: Serve as the contract between services layer and hooks
 * Consumer: Hooks in @/hooks/support/, hooks/queries/
 * Related Frontend Types: @/types/domain/support.ts (business logic types)
 */

/**
 * Support case metric API response (normalized)
 * Backend: CaseMetricResponse (snake_case)
 * Used by: Support analytics hooks
 */
export interface SupportCaseMetricApiResponse {
  status?: string; // Open, Resolved, Pending
  contactChannel?: string; // Email, Phone, Chat, etc.
  caseType?: string; // Bug, Feature Request, etc.
  openedYyyymm?: number; // YYYYMM format
  resolvedYyyymm?: number; // YYYYMM format
  division?: string;
  bu?: string;
  mainProduct?: string;
  subProduct?: string;
  productItem?: string;
  totalSupportTickets: number;
  resolvedTickets?: number;
  resolutionRatePercent?: number;
}

/**
 * Support case detail API response
 * Backend: CaseDetailResponse (assumed)
 * Used by: Case detail views
 */
export interface SupportCaseDetailApiResponse {
  caseId: string;
  caseNumber: string;
  status: string;
  priority?: string; // High, Medium, Low
  createdDate: string; // ISO format
  resolvedDate?: string; // ISO format
  resolutionTime?: number; // milliseconds
  description: string;
  assignedTo?: string;
  relatedProducts?: string[];
  contactChannel?: string;
}

/**
 * Paginated support data API response
 * Used by: API endpoints returning support data lists
 */
export interface PaginatedSupportResponse<T = any> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}
