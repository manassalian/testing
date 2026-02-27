import React, { useState, useMemo } from 'react';
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { formatRevenue } from '@/utils/formatters';
import { useProductItemRevenue } from '@/hooks/useProductItemRevenueInSubProduct';
import { useProductItemChurnRates } from '@/hooks/churn/useProductItemChurnRates';
import { ChartLoader } from '@/components/common';

/**
 * ProductItemsList - Interactive list of product items with drill-down capability
 * Shows key metrics for each product item with click-through navigation
 * Combines revenue data (Revenue API) + customer counts (Churn API)
 *
 * Uses real API data from:
 * - Revenue: POST /subscription_revenue/metrics?level=product_item
 * - Customers: POST /analytics/churn?level=product_item (for accurate customer counts)
 */

interface ProductItem {
    id: string;
    name: string;
    revenue: number;
    revenueDisplay: string;
    customers: number;
}

type SortField = 'name' | 'revenue' | 'customers';
type SortDirection = 'asc' | 'desc';

interface ProductItemsListProps {
    subProductName?: string | null;
    productName?: string | null;
    onProductItemClick?: (productItemId: string) => void;
    searchQuery?: string;
}

const ProductItemsList: React.FC<ProductItemsListProps> = ({ subProductName, productName, onProductItemClick, searchQuery = '' }) => {
    console.log('[ProductItemsList] Rendered with filters:', { subProductName, productName });

    // Fetch product items revenue data from Revenue API
    const { productItems: apiProductItems, isLoading: revenueLoading } = useProductItemRevenue(subProductName, productName);

    // Fetch product items customer counts from Churn API (product_item level)
    // NOTE: Stage 2 skips sub_product and goes directly to product_item level
    const { productItems: churnProductItems, isLoading: churnLoading } = useProductItemChurnRates(productName, null);  // Pass productName, null for buId (gets from store)

    // Sorting state
    const [sortField, setSortField] = useState<SortField>('revenue');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    // Transform and merge API data from both sources
    const productItems: ProductItem[] = useMemo(() => {
        if (!apiProductItems || apiProductItems.length === 0) return [];

        // Create a map of churn data for quick lookup by product item name
        const churnMap = new Map(
            churnProductItems.map(item => [
                item.productItemName,
                { customers: item.totalCustomers }
            ])
        );

        // Merge revenue data with churn customer counts
        return apiProductItems.map((productItem) => {
            const churnData = churnMap.get(productItem.productItemName);
            const customerCount = churnData?.customers || productItem.customers || 0;

            return {
                id: productItem.productItemName,
                name: productItem.productItemName,
                revenue: productItem.revenue,
                revenueDisplay: formatRevenue(productItem.revenue),
                customers: customerCount,  // ✅ Use churn API customer count (more accurate)
            };
        });
    }, [apiProductItems, churnProductItems]);

    // Sort product items
    const sortedProductItems = useMemo(() => {
        const sorted = [...productItems];

        sorted.sort((a, b) => {
            let aValue: any = a[sortField];
            let bValue: any = b[sortField];

            // Handle string comparison (name)
            if (typeof aValue === 'string' && typeof bValue === 'string') {
                return sortDirection === 'asc'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }

            // Handle numeric comparison (revenue, customers)
            if (sortDirection === 'asc') {
                return aValue - bValue;
            } else {
                return bValue - aValue;
            }
        });

        return sorted;
    }, [productItems, sortField, sortDirection]);

    // Handle column header click for sorting
    const handleSort = (field: SortField) => {
        if (sortField === field) {
            // Toggle direction if same field
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            // Set new field with default direction
            setSortField(field);
            setSortDirection(field === 'revenue' || field === 'customers' ? 'desc' : 'asc');
        }
    };

    // Render sort icon
    const renderSortIcon = (field: SortField) => {
        if (sortField !== field) {
            return <ArrowUpDown size={12} className="text-slate-400" />;
        }
        return sortDirection === 'asc' ? (
            <ArrowUp size={12} className="text-blue-600" />
        ) : (
            <ArrowDown size={12} className="text-blue-600" />
        );
    };

    // Filtered items based on search (from prop)
    const filteredItems = useMemo(() => {
        if (!searchQuery) return sortedProductItems;
        return sortedProductItems.filter(item =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [sortedProductItems, searchQuery]);

    // Show loading state (wait for both revenue and churn data)
    if (revenueLoading || churnLoading) {
        return <ChartLoader />;
    }

    // Show empty state (raw data)
    if (productItems.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No product items available</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header with Sortable Columns */}
            <div className="px-4 py-2 border-b-2 border-slate-200 bg-slate-50/50">
                <div className="grid grid-cols-12 gap-2 text-sm font-bold text-slate-600 uppercase tracking-wider">
                    {/* Product Item Name - Sortable */}
                    <button
                        onClick={() => handleSort('name')}
                        className="col-span-6 flex items-center gap-1.5 hover:text-brand-600 transition-colors"
                    >
                        <span>Product Item</span>
                        {renderSortIcon('name')}
                    </button>

                    {/* Revenue - Sortable */}
                    <button
                        onClick={() => handleSort('revenue')}
                        className="col-span-3 flex items-center justify-end gap-1.5 hover:text-brand-600 transition-colors"
                    >
                        <span>Revenue</span>
                        {renderSortIcon('revenue')}
                    </button>

                    {/* Customers - Sortable */}
                    <button
                        onClick={() => handleSort('customers')}
                        className="col-span-3 flex items-center justify-end gap-1.5 hover:text-brand-600 transition-colors"
                    >
                        <span>Customers</span>
                        {renderSortIcon('customers')}
                    </button>
                </div>
            </div>

            {/* List - Scrollable */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
                {filteredItems.length > 0 ? (
                    filteredItems.map((productItem) => (
                        <button
                            key={productItem.id}
                            onClick={() => onProductItemClick?.(productItem.id)}
                            className="w-full px-4 py-3 border-b border-slate-100 hover:bg-brand-50/50 transition-all duration-200 group text-left"
                        >
                            <div className="grid grid-cols-12 gap-2 items-center">
                                {/* Name */}
                                <div className="col-span-6 flex items-center gap-2">
                                    <span className="text-[14px] font-bold text-slate-800 truncate group-hover:text-brand-700 transition-colors">
                                        {productItem.name}
                                    </span>
                                    <ChevronRight
                                        size={14}
                                        className="text-slate-400 group-hover:text-brand-600 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                                    />
                                </div>

                                {/* Revenue */}
                                <div className="col-span-3 text-right">
                                    <span className="text-[14px] font-bold text-slate-800">{productItem.revenueDisplay}</span>
                                </div>

                                {/* Customers */}
                                <div className="col-span-3 text-right">
                                    <span className="text-[14px] font-semibold text-slate-600">
                                        {productItem.customers.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </button>
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 p-6">
                        <p className="text-sm font-semibold">No results found</p>
                        <p className="text-xs">Try adjusting your search</p>
                    </div>
                )}
            </div>

            {/* Footer with Live Data Badge */}
            <div className="px-4 py-2 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                    {filteredItems.length} {filteredItems.length === 1 ? 'Item' : 'Items'}
                </span>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-semibold">Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default ProductItemsList;
