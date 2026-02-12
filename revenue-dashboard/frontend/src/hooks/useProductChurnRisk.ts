import { useMemo } from 'react';
import { DIM_PRODUCT } from '@mocks/data/dimensions';
// Risk is simulated as it's not directly in facts efficiently for this view

export interface ProductRiskResult {
  product: string;
  low: number;
  medium: number;
  high: number;
}

export const useProductChurnRisk = (buId?: string | null) => {
  const data = useMemo(() => {
    // 1. Filter products by BU if provided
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

    // 2. Aggregate unique Main Products
    const uniqueProducts = Array.from(new Set(relevantProducts.map(p => p.Main_Product_Name)));

    // 3. Generate risk distribution for each product
    return uniqueProducts.map(product => {
      // Deterministic hash for consistent "random" values
      const hash = product.split('').reduce((a, b) => a + b.charCodeAt(0), 0);

      // Generate low/med/high counts (simulating customer counts)
      const low = (hash % 40) + 20; // 20-60
      const medium = (hash % 15) + 5; // 5-20
      const high = (hash % 10) + 1;   // 1-11

      return {
        product,
        low,
        medium,
        high
      };
    }).slice(0, 8); // Limit to top 8 for chart clarity

  }, [buId]);

  return { data };
};
