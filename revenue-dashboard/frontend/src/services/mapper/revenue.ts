/**
 * Revenue Mapper
 * Transforms revenue API responses (snake_case) to frontend types (camelCase)
 */

import { RevenueMetricsResponse } from '@/services/api/backendApi';

/**
 * Extended response type for customer dimension
 */
export interface CustomerRevenueResponse extends RevenueMetricsResponse {
  customer?: string;          // Account ID (e.g., "Account-145164")
  customer_name?: string;     // Full customer name
}

/**
 * Frontend customer data type
 */
export interface CustomerData {
  id: string;
  name: string;
  revenue: number; // In thousands
}

export default class RevenueMapper {
  /**
   * Transform API customer revenue response to CustomerData
   * Used by Top Customers by Revenue chart
   */
  static toCustomerData(apiData: CustomerRevenueResponse): CustomerData {
    const revenue = (apiData.total_revenue ?? 0) as number;

    return {
      id: apiData.customer || 'unknown',
      name: apiData.customer_name || 'Unknown Customer',
      revenue: Math.round(revenue / 1000),  // Convert to thousands
    };
  }

  /**
   * Transform array of customer revenue responses
   */
  static toCustomerDataArray(apiDataArray: CustomerRevenueResponse[]): CustomerData[] {
    return apiDataArray.map(item => this.toCustomerData(item));
  }
}
