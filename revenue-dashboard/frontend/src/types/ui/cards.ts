/**
 * Card Component Shared Types
 *
 * Reusable prop interfaces for card components
 * These are shared across multiple features
 */

/**
 * KPI Card data structure
 */
export interface KPICardData {
  title: string;
  value: string | number;
  unit?: string;
  trend?: {
    direction: 'up' | 'down' | 'stable';
    percent: number;
    period: string; // e.g., "vs last month"
  };
  sparkline?: number[]; // Mini trend line data
  onClick?: () => void;
  loading?: boolean;
  error?: Error | null;
}

/**
 * Info card data
 */
export interface InfoCardData {
  title: string;
  content: string | React.ReactNode;
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Status card data
 */
export interface StatusCardData {
  title: string;
  status: 'healthy' | 'warning' | 'critical' | 'neutral';
  statusLabel: string;
  details: Array<{ label: string; value: string | number }>;
  trend?: number; // Trend percentage
}

/**
 * Summary card with metric breakdown
 */
export interface SummaryCardData {
  title: string;
  mainValue: number | string;
  mainLabel: string;
  breakdown: Array<{
    label: string;
    value: number | string;
    percentage?: number;
    color?: string;
  }>;
}

/**
 * List item for card content
 */
export interface ListItemData {
  id: string;
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: string;
  action?: () => void;
}

/**
 * Card with header/footer actions
 */
export interface CardAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
}
