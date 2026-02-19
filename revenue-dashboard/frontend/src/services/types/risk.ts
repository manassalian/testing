/**
 * Backend API Types for Risk Analysis
 * Matches backend API response format (snake_case)
 */

export interface RiskBucketFilter {
  Month?: number[];
  Business_Unit?: string[];
  Customer_Country_Code?: string[];
  Customer?: string[];
  Main_Product_Name?: string[];
  Sub_Product_Name?: string[];
  Product_Item_Name?: string[];
  Risk_Score_Category?: string[];
}

export interface RiskBucketResponse {
  risk_score_category: string;
  customer_count: number;
}

export interface RiskPredictionFilter {
  business_unit?: string[];
  main_product_name?: string[];
  sub_product_name?: string[];
  product_item_name?: string[];
  country?: string[];
  offset?: number;
  limit?: number;
}

export interface RiskPredictionItem {
  Business_Unit: string;
  Main_Product_Name: string;
  Sub_Product_Name: string;
  Product_Item_Name: string;
  Risk_Score_Category: string;
  Customer_Country_Code: string;
  Customer: string;
  Customer_Name: string;
  Churn_Probability: number;
}

export interface RiskPredictionResponse {
  total: number;
  items: RiskPredictionItem[];
}
