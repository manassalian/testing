/**
 * Filter UI Component Shared Types
 *
 * Reusable prop interfaces for filter components
 * These are shared across multiple features
 */

/**
 * Filter option for dropdowns/selectors
 */
export interface FilterOption<T = string | number> {
  id: T;
  label: string;
  description?: string;
  count?: number; // Number of matching items
  disabled?: boolean;
  icon?: React.ReactNode;
  color?: string;
}

/**
 * Filter group for grouped selections
 */
export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  collapsed?: boolean;
  multiSelect?: boolean;
}

/**
 * Date range filter
 */
export interface DateRangeFilter {
  startDate: string; // ISO date
  endDate: string; // ISO date
  presetLabel?: string; // e.g., "Last 30 Days"
}

/**
 * Numeric range filter
 */
export interface NumericRangeFilter {
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

/**
 * Filter state for a specific filter
 */
export interface FilterState {
  filterId: string;
  selectedValues: (string | number)[];
  isOpen: boolean;
  searchTerm?: string;
}

/**
 * Filter chip/badge display
 */
export interface FilterChip {
  id: string;
  label: string;
  onRemove: () => void;
  color?: string;
  icon?: React.ReactNode;
}

/**
 * Filter bar configuration
 */
export interface FilterBarConfig {
  filters: FilterGroup[];
  onApply: (selectedFilters: Record<string, (string | number)[]>) => void;
  onReset: () => void;
  submitLabel?: string;
  resetLabel?: string;
}

/**
 * Advanced filter condition
 */
export interface FilterCondition {
  field: string;
  operator: 'equals' | 'contains' | 'greater' | 'less' | 'between' | 'in';
  value: string | number | [number, number];
}
