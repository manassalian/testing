import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Product revenue slice for donut chart */
export interface ProductPortfolioSlice {
    name: string;
    value: number;
    businessUnit: string;
}

/** Aggregated product portfolio result */
export interface ProductPortfolioResult {
    data: ProductPortfolioSlice[];
    totalRevenue: number;
}

/**
 * Hook: useProductPortfolio
 * Chart: ProductPortfolioDonut
 *
 * Aggregates total revenue per product from FACT_SUBSCRIPTION_REVENUE,
 * joined with DIM_PRODUCT for product names. Returns top products
 * by revenue for a donut visualization.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['product-portfolio'],
 *   queryFn: () => api.getProductPortfolio()
 * });
 */
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

export const useProductPortfolio = (filters: { customerId?: string, limit?: number } = {}): ProductPortfolioResult => {
    const limit = filters.limit ?? 6;
    const customerId = filters.customerId;

    const data = useMemo(() => {
        // Build product lookup
        const productLookup = new Map(
            DIM_PRODUCT.map(p => [p.Product_Key, p])
        );

        const customerKey = getCustomerKey(customerId);

        // Aggregate revenue by product
        const revenueMap = new Map<number, number>();
        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            if (customerKey && r.Customer_Key !== customerKey) return;
            revenueMap.set(r.Product_Key, (revenueMap.get(r.Product_Key) ?? 0) + r.Revenue_Amount);
        });

        // Sort by revenue desc and take top N
        return [...revenueMap.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([productKey, revenue]) => {
                const product = productLookup.get(productKey);
                return {
                    name: product?.Sub_Product_Name ?? `Product ${productKey}`,
                    value: Math.round(revenue / 1000), // Revenue in thousands
                    businessUnit: product?.Business_Unit ?? 'Unknown',
                };
            });
    }, [limit, customerId]);

    const totalRevenue = useMemo(() =>
        data.reduce((s, d) => s + d.value, 0),
        [data]
    );

    return { data, totalRevenue };
};
