/**
 * Filter Types for Dashboard
 *
 * Defines filter types for level-based data filtering and metric grouping
 */

export type Level = 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item';
export type MetricGrouping = 'status' | 'contact_channel' | 'case_type';

export interface SupportCaseFilters {
  level: Level;
  metricGrouping: MetricGrouping | null;
  caseType?: string;
  status?: string;
  channel?: string;
}

export const LEVEL_OPTIONS: { id: Level; name: string; description?: string }[] = [
  { id: 'overall', name: 'Overall Portfolio', description: 'All business units' },
  { id: 'bu', name: 'Business Unit', description: 'Specific BU' },
  { id: 'main_product', name: 'Main Product', description: 'Product level' },
  { id: 'sub_product', name: 'Sub-Product', description: 'Sub-product level' },
  { id: 'product_item', name: 'Product Item', description: 'Item level' }
];

export const METRIC_GROUPING_OPTIONS: { id: MetricGrouping; name: string; description?: string }[] = [
  { id: 'status', name: 'Status', description: 'Group by case status' },
  { id: 'contact_channel', name: 'Contact Channel', description: 'Group by support channel' },
  { id: 'case_type', name: 'Case Type', description: 'Group by case type' }
];
