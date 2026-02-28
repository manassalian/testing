/**
 * Chart Component Shared Types
 *
 * Reusable prop interfaces for chart components
 * These are shared across multiple features
 *
 * Chart-specific component props are defined inline in each chart component
 */

/**
 * Base data point for time series charts
 */
export interface TimeSeriesDataPoint {
  date: string;
  value: number;
  label?: string;
}

/**
 * Base data point for category charts (pie, bar)
 */
export interface CategoryDataPoint {
  category: string;
  value: number;
  percentage?: number;
  color?: string;
}

/**
 * Metric card data
 */
export interface MetricCardData {
  label: string;
  value: number | string;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendPercent?: number;
  comparison?: string;
}

/**
 * Tooltip content for charts
 */
export interface ChartTooltip {
  title: string;
  items: Array<{
    label: string;
    value: string | number;
    color?: string;
  }>;
}

/**
 * Chart axis configuration
 */
export interface AxisConfig {
  key: string;
  label: string;
  type: 'number' | 'category' | 'date';
  format?: (value: any) => string;
  domain?: [number, number];
}

/**
 * Legend configuration for charts
 */
export interface LegendConfig {
  position: 'top' | 'right' | 'bottom' | 'left';
  layout?: 'vertical' | 'horizontal';
  wrapperStyle?: Record<string, any>;
}
