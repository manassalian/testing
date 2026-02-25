import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

export const useProductRevenueTrend = (mainProductName?: string) => {
  const data = useMemo(() => {
    // 1. Identify relevant product keys
    const products = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const productKeys = new Set(products.map(p => p.Product_Key));

    if (productKeys.size === 0) return [];

    // 2. Aggregate monthly revenue
    const recentDates = DIM_DATE.slice(-6); // Last 6 months

    return recentDates.map(date => {
      const monthRevenue = FACT_SUBSCRIPTION_REVENUE
        .filter(r => r.Date_Key === date.Date_Key && productKeys.has(r.Product_Key))
        .reduce((sum, r) => sum + r.Revenue_Amount, 0);

      return {
        month: date.Month.substring(0, 3) + ' ' + String(date.Year).slice(-2),
        revenue: Math.round(monthRevenue / 100000) / 10 // Millions with 1 decimal? Or Thousands? 
        // Mock had 2.2 -> Millions.
        // If real data is ~10k-50k per subproduct, total might be 200k-500k. 0.5M?
        // Let's use Millions.
      };
    });
  }, [mainProductName]);

  return { data };
};
