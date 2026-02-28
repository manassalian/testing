/**
 * Table Component Shared Types
 *
 * Reusable prop interfaces for table components
 * These are shared across multiple features
 */

/**
 * Table column definition (generic)
 */
export interface TableColumn<T = any> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => React.ReactNode;
  format?: (value: any) => string;
}

/**
 * Table row action
 */
export interface TableRowAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (rowData: any) => void;
  disabled?: (rowData: any) => boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

/**
 * Table sort state
 */
export interface TableSortState {
  key: string;
  direction: 'asc' | 'desc';
}

/**
 * Table pagination state
 */
export interface TablePaginationState {
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
}

/**
 * Table row context menu item
 */
export interface TableContextMenuItem {
  label: string;
  onClick: (rowData: any) => void;
  icon?: React.ReactNode;
  dangerous?: boolean;
  disabled?: boolean;
}

/**
 * Table selection state
 */
export interface TableSelectionState {
  selectedRows: Set<string>;
  isAllSelected: boolean;
  toggleRow: (id: string) => void;
  toggleAll: () => void;
  clear: () => void;
}

/**
 * Expandable row config
 */
export interface ExpandableRowConfig<T = any> {
  isExpandable: (row: T) => boolean;
  expandedContent: (row: T) => React.ReactNode;
  defaultExpanded?: boolean;
}
