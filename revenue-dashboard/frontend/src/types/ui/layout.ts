/**
 * Layout Component Shared Types
 *
 * Reusable prop interfaces for layout components
 * These are shared across multiple features
 */

/**
 * Navigation breadcrumb item
 */
export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  current?: boolean;
  icon?: React.ReactNode;
}

/**
 * Navigation menu item
 */
export interface NavMenuItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  badge?: {
    count: number;
    variant?: 'primary' | 'danger' | 'warning';
  };
  children?: NavMenuItem[];
  disabled?: boolean;
}

/**
 * Sidebar navigation section
 */
export interface NavSection {
  id: string;
  title?: string;
  items: NavMenuItem[];
  collapsible?: boolean;
  defaultOpen?: boolean;
}

/**
 * Grid layout item
 */
export interface GridItem {
  id: string;
  xs?: number; // Columns on mobile (1-12)
  sm?: number; // Columns on tablet (1-12)
  md?: number; // Columns on desktop (1-12)
  lg?: number; // Columns on large screen (1-12)
}

/**
 * Dashboard section/panel
 */
export interface DashboardSection {
  id: string;
  title: string;
  subtitle?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  actions?: Array<{
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  }>;
}

/**
 * Tab item
 */
export interface TabItem {
  id: string;
  label: string;
  badge?: number;
  disabled?: boolean;
  icon?: React.ReactNode;
  content?: React.ReactNode;
}

/**
 * Modal/Dialog action button
 */
export interface DialogAction {
  id: string;
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Page header configuration
 */
export interface PageHeader {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: Array<{
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary';
  }>;
}

/**
 * Spacing/Padding configuration
 */
export interface SpacingConfig {
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}
