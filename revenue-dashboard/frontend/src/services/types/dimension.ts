/**
 * Backend API Types for Dimension Tables
 * Matches backend API response format (snake_case)
 */

export interface GeographyDimension {
  geography_id: string;
  geography_name: string;
  region?: string;
  country?: string;
}

export interface BUDimension {
  bu_id: string;
  bu_name: string;
  div_id?: string;
}

export interface BUDimensionResponse {
  status: number;
  message: string;
  data: BUDimension[];
}

export interface DateDimension {
  date_key: number;
  year: number;
  month: number;
  quarter: number;
}

export interface ProductDimension {
  product_key: string;
  product_name: string;
  sub_product_name: string;
  product_item_name: string;
}

export interface Division {
  div_id: string;
  division_name: string;
}

export interface DivisionCreate {
  div_id: string;
  division_name: string;
}
