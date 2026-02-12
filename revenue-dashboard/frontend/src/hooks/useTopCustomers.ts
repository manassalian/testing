import { useMemo } from 'react';
import { DIM_CUSTOMER, DIM_PRODUCT } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE, FACT_CASE } from '@mocks/data/facts';

export interface CustomerData {
    id: string;
    name: string;
    revenue: number; // In thousands
    risk: 'Low' | 'Medium' | 'High';
    tickets: number;
}

export interface TopCustomersResult {
    data: CustomerData[];
}

/**
 * Hook: useTopCustomers
 * Retrieves top customers based on revenue, optionally filtered by hierarchy.
 */
export const useTopCustomers = (filters: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemId?: string | null;
} = {}): TopCustomersResult => {
    const data = useMemo(() => {
        let revenueFacts = FACT_SUBSCRIPTION_REVENUE;

        // Filter Facts by Hierarchy
        // Note: FACT_SUBSCRIPTION_REVENUE links Product_Key.
        // We need to resolve IDs to keys or names to filter.
        // For simplicity, we assume IDs passed are Names (as per previous fixes).

        if (filters.itemId) {
            // Filter by Item Name
            const relevantProductKeys = DIM_PRODUCT
                .filter(p => p.Product_Item_Name === filters.itemId)
                .map(p => p.Product_Key);
            revenueFacts = revenueFacts.filter(r => relevantProductKeys.includes(r.Product_Key));
        } else if (filters.subProductId) {
            const relevantProductKeys = DIM_PRODUCT
                .filter(p => p.Sub_Product_Name === filters.subProductId)
                .map(p => p.Product_Key);
            revenueFacts = revenueFacts.filter(r => relevantProductKeys.includes(r.Product_Key));
        } else if (filters.productId) {
            const relevantProductKeys = DIM_PRODUCT
                .filter(p => p.Main_Product_Name === filters.productId)
                .map(p => p.Product_Key);
            revenueFacts = revenueFacts.filter(r => relevantProductKeys.includes(r.Product_Key));
        }
        // buId filter omitted for brevity but follows same pattern (via Transformer lookup)

        // Aggregate Revenue by Customer
        const customerMap = new Map<number, number>();
        revenueFacts.forEach(r => {
            customerMap.set(r.Customer_Key, (customerMap.get(r.Customer_Key) || 0) + r.Revenue_Amount);
        });

        // Sort and Top 10
        const topKeys = Array.from(customerMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        return topKeys.map(([key, rev]) => {
            const customer = DIM_CUSTOMER.find(c => c.Customer_Key === key);
            const name = customer ? customer.Account_Name : `Customer ${key}`;

            // Mock Tickets count from FACT_CASE if available, or random
            const tickets = FACT_CASE.filter(c => c.Customer_Key === key).length;

            // Mock Risk based on Tickets/Revenue ratio?
            const riskScore = tickets > 5 ? 'High' : (tickets > 2 ? 'Medium' : 'Low');

            return {
                id: `cust-${key}`,
                name: name,
                revenue: Math.round(rev / 1000),
                risk: riskScore as 'Low' | 'Medium' | 'High',
                tickets: tickets
            };
        });
    }, [filters.buId, filters.productId, filters.subProductId, filters.itemId]);

    return { data };
};
