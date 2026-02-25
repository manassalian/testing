import { useMemo } from 'react';
import { DIM_PRODUCT } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';

export interface TopProductResult {
  product: string;
  revenue: number;
}

export const useTopProductsByRevenue = (buId?: string | null) => {
  const data = useMemo(() => {
    // 1. Filter products if buId provided
    // Mapping buId to Business_Unit if necessary, similar to useProductsInBU
    const buMap: Record<string, string> = {
      'finance': 'Financial',
      'hr': 'Consumer',
      'legal': 'Industrial',
      'sales': 'Technology',
      'marketing': 'Healthcare'
    };
    const targetBU = buId ? (buMap[buId] || buId) : null;

    const relevantProducts = targetBU
      ? DIM_PRODUCT.filter(p => p.Business_Unit === targetBU)
      : DIM_PRODUCT;

    // 2. Aggregate Revenue by Main_Product_Name
    const productRevenue = new Map<string, number>();

    relevantProducts.forEach(p => {
      const key = p.Main_Product_Name;
      const rev = FACT_SUBSCRIPTION_REVENUE
        .filter(r => r.Product_Key === p.Product_Key)
        .reduce((sum, r) => sum + r.Revenue_Amount, 0);

      productRevenue.set(key, (productRevenue.get(key) || 0) + rev);
    });

    // 3. Convert to array and sort
    return Array.from(productRevenue.entries())
      .map(([product, revenue]) => ({
        product,
        revenue: Math.round(revenue / 1000) // In Thousands
      }))
      .sort((a, b) => b.revenue - a.revenue);

  }, [buId]);

  return { data };
};
