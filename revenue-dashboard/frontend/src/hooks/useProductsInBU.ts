import { useMemo } from 'react';
import { DIM_PRODUCT, DIM_DATE } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { getBusinessUnitById } from '@mocks/data/transformers';

export interface Product {
  id: string;
  name: string;
  revenue: number;
  churn: number;
  risk: number;
  trend: 'good' | 'risk' | 'neutral';
  category: string;
}

export interface ProductsInBUResult {
  data: Product[];
}

/**
 * Hook: useProductsInBU
 * Retrieves all main products for a given Business Unit.
 * Aggregates revenue, churn, and risk from mock data (FACT_SUBSCRIPTION_REVENUE).
 */
export const useProductsInBU = (buId: string | null): ProductsInBUResult => {
  const data = useMemo(() => {
    if (!buId) return [];

    console.log('[DEBUG] useProductsInBU called with:', buId);

    // 1. Resolve BU Name using transformer helper
    // transforms 'bu-construction' -> 'EG Construction'
    const bu = getBusinessUnitById(buId);
    let targetBUName = bu ? bu.name : null;

    if (!targetBUName) {
      console.warn(`Business Unit ID '${buId}' not found in mocks. Using fallback.`);
      // Fallback map based on known hierarchy
      const manualMap: Record<string, string> = {
        'bu-construction': 'EG Construction',
        'bu-energy': 'EG Energy', // Note: Hierarchy says 'EG Energy Management Systems', DIM might be shorter?
        // Let's check DIM string from transformer logic: 'EG Energy'.
        // Hierarchy says 'EG Energy Management Systems'. Mismatch?
        // If Hierarchy value is used for Selector, buId is 'bu-energy'.
        // Transformer 'bu-energy' maps to 'EG Energy'.
        // So if I use 'EG Energy', it matches DIM.
        'bu-healthcare': 'EG Healthcare',
        'bu-fm': 'Facility Management'
      };
      if (manualMap[buId]) targetBUName = manualMap[buId];
    }

    if (!targetBUName) {
      return [];
    }

    // 2. Filter products by BU
    // Use includes for safety vs exact match if names vary slightly
    const products = DIM_PRODUCT.filter(p => p.Business_Unit === targetBUName || p.Business_Unit.includes(targetBUName!));
    console.log('[DEBUG] Items found for BU:', products.length);

    // 3. Aggregate by Main_Product_Name
    const productMap = new Map<string, {
      revenue: number;
      customers: Set<number>;
      recentCustomers: Set<number>;
    }>();

    // Helper to check if a date is 'recent' (e.g., 2026)
    const recentYear = 2026;

    products.forEach(p => {
      const key = p.Main_Product_Name;
      if (!productMap.has(key)) {
        productMap.set(key, { revenue: 0, customers: new Set(), recentCustomers: new Set() });
      }
      const stats = productMap.get(key)!;

      // Find revenue records for this product (sub-product key)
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

    return Array.from(productMap.entries()).map(([name, stats], index) => {
      // Calculate Churn Rate: (Total Customers - Recent Customers) / Total Customers
      // This is a simplified proxy for churn
      const totalCust = stats.customers.size;
      const recentCust = stats.recentCustomers.size;
      const churnRate = totalCust > 0 ? ((totalCust - recentCust) / totalCust) * 100 : 0;

      // Risk score: heavily influenced by churn and revenue trend (simulated here)
      const riskScore = Math.min(100, Math.max(0, churnRate * 1.5 + (stats.revenue < 1000000 ? 20 : 0)));

      return {
        id: name,
        name: name,
        revenue: Math.round(stats.revenue / 1000), // Thousands
        churn: Math.round(churnRate * 10) / 10,
        risk: Math.round(riskScore),
        trend: (churnRate < 10 ? 'good' : (churnRate < 30 ? 'neutral' : 'risk')) as 'good' | 'risk' | 'neutral',
        category: 'General'
      };
    }).sort((a, b) => b.revenue - a.revenue);

  }, [buId]);

  return { data };
};
