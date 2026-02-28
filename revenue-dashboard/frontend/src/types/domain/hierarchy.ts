/**
 * Hierarchy/Navigation Domain Types
 *
 * Frontend types for organizational hierarchy and drill-down navigation (camelCase)
 * Backend API types: @/services/types/dimension.ts (snake_case)
 * API-normalized types: @/types/api/dimension.ts
 *
 * Purpose: Navigate the product/organizational hierarchy (Portfolio → Division → BU → Product → SubProduct → Item → Customer)
 * Usage: Components for hierarchy selection, drill-down, and breadcrumb navigation
 */

/**
 * Division in the organization
 * Top level of the hierarchy
 */
export interface Division {
  divId: string;
  divisionName: string;
  description?: string;
  isActive: boolean;
  createdDate?: string;
}

/**
 * Business Unit within a Division
 * Second level of the hierarchy
 */
export interface BusinessUnit {
  buId: string;
  buName: string;
  divId: string;
  divisionName?: string;
  description?: string;
  isActive: boolean;
  createdDate?: string;
}

/**
 * Product in the product hierarchy
 * Third level of the hierarchy
 */
export interface Product {
  productKey: string;
  productName: string;
  description?: string;
  isActive: boolean;
  parentProductKey?: string;
}

/**
 * Sub-product (product category/module)
 * Fourth level of the hierarchy
 */
export interface SubProduct {
  subProductName: string;
  productName: string;
  productKey: string;
  description?: string;
  isActive: boolean;
}

/**
 * Product Item (lowest level of product hierarchy)
 * Fifth level of the hierarchy
 */
export interface ProductItem {
  productItemName: string;
  productName: string;
  subProductName?: string;
  productKey: string;
  description?: string;
  isActive: boolean;
}

/**
 * Breadcrumb item for navigation
 * Represents current position in hierarchy
 */
export interface BreadcrumbItem {
  level: 'PORTFOLIO' | 'DIVISION' | 'BU' | 'PRODUCT' | 'SUBPRODUCT' | 'ITEM';
  label: string;
  id: string;
  icon?: string;
}

/**
 * Hierarchy navigation state
 * Tracks current position and available drill-down options
 */
export interface HierarchyNavigationState {
  currentLevel: 'PORTFOLIO' | 'DIVISION' | 'BU' | 'PRODUCT' | 'SUBPRODUCT' | 'ITEM';
  currentDivision?: Division;
  currentBU?: BusinessUnit;
  currentProduct?: Product;
  currentSubProduct?: SubProduct;
  currentItem?: ProductItem;
  breadcrumb: BreadcrumbItem[];
  canDrillDown: boolean;
  canDrillUp: boolean;
}

/**
 * Date dimension for filtering
 */
export interface DateDimension {
  dateKey: number; // YYYYMMDD format
  year: number;
  month: number;
  quarter: number;
  dayOfWeek?: string;
  isWeekend: boolean;
}

/**
 * Geography/Country dimension
 */
export interface Geography {
  countryCode: string;
  country: string;
  region?: string;
  isActive: boolean;
}

/**
 * Portfolio summary (all business units rolled up)
 * Top-level aggregation
 */
export interface PortfolioSummary {
  totalDivisions: number;
  totalBusinessUnits: number;
  totalProducts: number;
  totalCustomers: number;
  totalRevenue: number;
}
