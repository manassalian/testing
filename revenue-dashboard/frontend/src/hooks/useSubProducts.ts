import { useMemo } from 'react';
import { DIM_PRODUCT, DIM_DATE } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';

/** Sub-Product item */
export interface SubProduct {
  id: string;
  name: string;
  revenue: number;
  churn: number;
  risk: number;
}

export interface SubProductsResult {
  data: SubProduct[];
}

/**
 * Hook: useSubProducts
 * Retrieves all sub-products for a given Main Product Name.
 * Aggregates revenue and calculates risk from real mock data (FACT_SUBSCRIPTION_REVENUE).
 */
export const useSubProducts = (productId: string | null): SubProductsResult => {
  const data = useMemo(() => {
    // productId here corresponds to Main_Product_Name from the parent selection
    if (!productId) return [];

    // 1. Filter DIM_PRODUCT by Main_Product_Name
    const products = DIM_PRODUCT.filter(p => p.Main_Product_Name === productId);

    // 2. Aggregate by Sub_Product_Name
    const subMap = new Map<string, {
      revenue: number;
      customers: Set<number>;
      recentCustomers: Set<number>;
    }>();

    const recentYear = 2026;

    products.forEach(p => {
      const key = p.Sub_Product_Name;
      if (!subMap.has(key)) {
        subMap.set(key, { revenue: 0, customers: new Set(), recentCustomers: new Set() });
      }
      const stats = subMap.get(key)!;

      const revenues = FACT_SUBSCRIPTION_REVENUE.filter(r => r.Product_Key === p.Product_Key);

      revenues.forEach(r => {
        stats.revenue += r.Revenue_Amount;
        stats.customers.add(r.Customer_Key);

        const date = DIM_DATE.find(d => d.Date_Key === r.Date_Key);
        if (date && date.Year === recentYear) {
          stats.recentCustomers.add(r.Customer_Key);
        }
      });
    });

    // 3. Transform and Sort
    return Array.from(subMap.entries()).map(([name, stats], index) => {
      const totalCust = stats.customers.size;
      const recentCust = stats.recentCustomers.size;
      const churnRate = totalCust > 0 ? ((totalCust - recentCust) / totalCust) * 100 : 0;

      // Calculate Risk Score from Churn (real data driven)
      // Base risk on churn + revenue size factor (smaller revenue -> higher relative risk volatility?)
      // Actually, let's keep it simple: Risk ~ Churn.
      const risk = Math.min(100, Math.max(0, churnRate * 1.5));

      return {
        id: name,
        name: name,
        revenue: Math.round(stats.revenue / 1000), // Thousands
        churn: Math.round(churnRate * 10) / 10,
        risk: Math.round(risk)
      };
    }).sort((a, b) => b.revenue - a.revenue);

  }, [productId]);

  return { data };
};
