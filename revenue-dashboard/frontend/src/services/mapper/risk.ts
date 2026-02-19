/**
 * Risk Analysis Mapper
 * Transforms backend API response (snake_case) to frontend types (camelCase)
 */

import type { RiskBucketResponse, RiskPredictionItem } from '../types/risk';

export interface RiskBucketFrontend {
  category: string;
  count: number;
}

export interface RiskPredictionFrontend {
  businessUnit: string;
  mainProductName: string;
  subProductName: string;
  productItemName: string;
  riskScoreCategory: string;
  customerCountryCode: string;
  customer: string;
  customerName: string;
  churnProbability: number;
}

export default class RiskMapper {
  static toBucketFrontend(data: RiskBucketResponse): RiskBucketFrontend {
    return {
      category: data.risk_score_category,
      count: data.customer_count,
    };
  }

  static toBucketFrontendArray(data: RiskBucketResponse[]): RiskBucketFrontend[] {
    return data.map(item => this.toBucketFrontend(item));
  }

  static toPredictionFrontend(data: RiskPredictionItem): RiskPredictionFrontend {
    return {
      businessUnit: data.Business_Unit,
      mainProductName: data.Main_Product_Name,
      subProductName: data.Sub_Product_Name,
      productItemName: data.Product_Item_Name,
      riskScoreCategory: data.Risk_Score_Category,
      customerCountryCode: data.Customer_Country_Code,
      customer: data.Customer,
      customerName: data.Customer_Name,
      churnProbability: data.Churn_Probability,
    };
  }

  static toPredictionFrontendArray(data: RiskPredictionItem[]): RiskPredictionFrontend[] {
    return data.map(item => this.toPredictionFrontend(item));
  }
}
