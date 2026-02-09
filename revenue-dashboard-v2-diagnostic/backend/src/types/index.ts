/**
 * Shared Types - Backend
 * These match the frontend types exactly
 * Consider extracting to a shared package for true type safety across both apps
 */

export interface BusinessUnit {
  id: string;
  name: string;
  revenue: number;
  customerCount: number;
  churnRate: number;
  healthScore: number;
  country: string;
}

export interface Product {
  id: string;
  name: string;
  businessUnitId: string;
  revenue: number;
  customerCount: number;
  churnRate: number;
  adoptionRate: number;
}

export interface Customer {
  id: string;
  name: string;
  productId: string;
  revenue: number;
  startDate: string;
  status: 'healthy' | 'at-risk' | 'critical';
  riskScore: number;
  churnProbability: number;
  lastActivityDate: string;
  country: string;
  industry: string;
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalCustomers: number;
  avgChurnRate: number;
  avgHealthScore: number;
  revenueGrowth: number;
  customerGrowth: number;
}

export interface SearchResult {
  type: 'bu' | 'product' | 'customer';
  id: string;
  name: string;
  relevance: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}
