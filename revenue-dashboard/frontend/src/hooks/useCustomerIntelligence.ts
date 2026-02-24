import { useState, useEffect, useMemo } from 'react';
import { getDistinctProducts, getProductItems } from '@/services/product';
import { getCustomersPaginated } from '@/services/customer';
import { CustomerType } from '@/components/features/CustomerIntelligence/CustomerTable';
import { ProductResponse, ProductItem } from '@/services/types/api';



interface UseCustomerIntelligenceProps {
    searchQuery: string;
    productFilter: string;
    productItemFilter: string;
    revenueMin: string;
    revenueMax: string;
    churnRiskFilter: 'all' | 'low' | 'medium' | 'high';
    page: number;
    limit: number;
}

export const useCustomerIntelligence = ({
    searchQuery,
    productFilter,
    productItemFilter,
    revenueMin,
    revenueMax,
    churnRiskFilter,
    page,
    limit
}: UseCustomerIntelligenceProps) => {
    const [products, setProducts] = useState<string[]>([]);
    const [productItems, setProductItems] = useState<string[]>([]);
    const [data, setData] = useState<CustomerType[]>([]);
    const [totalCustomers, setTotalCustomers] = useState(0);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [riskCounts, setRiskCounts] = useState({
        medium: 0,
        high: 0,
        total: 0
    });
    const [isLoading, setIsLoading] = useState(false);

    // Fetch initial products for filter
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const distinctProducts = await getDistinctProducts();
                const productNames = distinctProducts
                    .map(p => p.product_name)
                    .filter((name): name is string => !!name);
                setProducts(Array.from(new Set(productNames)));
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };
        fetchProducts();
    }, []);

    // Fetch product items when product filter changes
    useEffect(() => {
        const fetchItems = async () => {
            if (productFilter === 'All Products') {
                setProductItems([]);
                return;
            }
            try {
                const items = await getProductItems(productFilter);
                const itemNames = items
                    .map(i => i.product_item_name)
                    .filter((name): name is string => !!name);
                setProductItems(Array.from(new Set(itemNames)));
            } catch (error) {
                console.error('Error fetching product items:', error);
            }
        };
        fetchItems();
    }, [productFilter]);

    // TODO: Connect to actual paginated search API when backend is ready
    // For now, this is a skeleton ready for the real implementation
    useEffect(() => {
        const fetchCustomerData = async () => {
            setIsLoading(true);
            try {
                // In a real scenario, we'd pass filters to the backend
                // const result = await getCustomersWithFilters({ ...filters, page, limit });

                // Placeholder logic to simulate API delay
                // setData(result.items);
                // setTotalCustomers(result.total);
                // ...
            } catch (error) {
                console.error('Error fetching customer data:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCustomerData();
    }, [searchQuery, productFilter, productItemFilter, revenueMin, revenueMax, churnRiskFilter, page, limit]);

    return {
        products,
        productItems,
        data,
        totalCustomers,
        totalRevenue,
        riskCounts,
        isLoading
    };
};
