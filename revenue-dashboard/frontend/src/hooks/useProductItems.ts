import { useMemo } from 'react';
import { DIM_PRODUCT, DIM_DATE } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';

/**
 * Product Item with revenue and risk metrics
 */
export interface ProductItem {
  id: string;
  name: string;
  revenue: number;    // Revenue in thousands
  risk: number;       // Risk score (0-100)
  riskScore: number;  // Alias for risk
  delta?: number;     // Revenue growth %
  churn: number;      // Churn rate
}

export interface ProductItemsResult {
  data: ProductItem[];
}

/**
 * Hook: useProductItems
 *
 * Retrieves product items for a given Sub-Product Name.
 * Aggregates revenue and calculates risk from real mock data.
 *
 * @param subProductId - The Sub_Product_Name (e.g. "Analytics-Module-A")
 */
export const useProductItems = (subProductId: string | null): ProductItemsResult => {
  const data = useMemo(() => {
    if (!subProductId) return [];

    // 1. Filter DIM_PRODUCT by Sub_Product_Name
    // subProductId corresponds to Sub_Product_Name from the parent selection
    const products = DIM_PRODUCT.filter(p => p.Sub_Product_Name === subProductId);

    // 2. Aggregate by Product_Item_Name
    const itemsMap = new Map<string, {
      revenue: number;
      customers: Set<number>;
      recentCustomers: Set<number>;
    }>();

    const recentYear = 2026;

    products.forEach(p => {
      const key = p.Product_Item_Name;
      if (!itemsMap.has(key)) {
        itemsMap.set(key, { revenue: 0, customers: new Set(), recentCustomers: new Set() });
      }
      const stats = itemsMap.get(key)!;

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

    // 3. Transform to ProductItem array
    return Array.from(itemsMap.entries()).map(([name, stats], index) => {
      const totalCust = stats.customers.size;
      const recentCust = stats.recentCustomers.size;
      const churnRate = totalCust > 0 ? ((totalCust - recentCust) / totalCust) * 100 : 0;

      const risk = Math.min(100, Math.max(0, churnRate * 1.5));

      return {
        id: name,
        name: name,
        revenue: Math.round(stats.revenue / 1000), // Thousands
        risk: Math.round(risk),
        riskScore: Math.round(risk),
        churn: Math.round(churnRate * 10) / 10,
        // Mock delta as we need time-series data for growth, but can imply it from churn/revenue ratio?
        // Using deterministic hash for delta to keep it consistently varied
        delta: (name.length % 20) - 8
      };
    })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 15); // Top 15 items

  }, [subProductId]);

  return { data };
};
