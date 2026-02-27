import React, { useState, useMemo } from 'react';
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { formatRevenue } from '@/utils/formatters';
import { useProductRevenueInBU } from '@/hooks/useProductRevenueInBU';
import { ChartLoader } from '@/components/common';

/**
 * ProductsList - Interactive list of products with drill-down capability
 * Shows key metrics for each product with click-through navigation
 * PRD Section 5.2 - BU Dashboard Chart #1
 *
 * Uses real API data from:
 * POST /subscription_revenue/metrics?level=product
 * Body: { "bu_id": ["BU_300210"] }
 */

interface Product {
    id: string;
    name: string;
    revenue: number;
    revenueDisplay: string;
    customers: number;
}

type SortField = 'name' | 'revenue' | 'customers';
type SortDirection = 'asc' | 'desc';

interface ProductsListProps {
    buId?: string | null;
    onProductClick?: (productId: string) => void;
    searchQuery?: string;
}

const ProductsList: React.FC<ProductsListProps> = ({ buId, onProductClick, searchQuery = '' }) => {
    console.log('[ProductsList] Rendered with buId:', buId);

    // ✅ Fetch products for this BU from API
    // Returns separate loading states:
    // - isLoading: Revenue API (products display when this is false)
    // - churnLoading: Churn API (customer counts update as they arrive)
    const { products: apiProducts, isLoading } = useProductRevenueInBU(buId);

    // Sorting state
    const [sortField, setSortField] = useState<SortField>('revenue');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    // Transform API data
    const products: Product[] = useMemo(() => {
        if (!apiProducts || apiProducts.length === 0) return [];

        return apiProducts.map((product) => ({
            id: product.productName,
            name: product.productName,
            revenue: product.revenue,
            revenueDisplay: formatRevenue(product.revenue),
            customers: product.customers,
        }));
    }, [apiProducts]);

    // Sort products
    const sortedProducts = useMemo(() => {
        const sorted = [...products];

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
    }, [products, sortField, sortDirection]);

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

    // Filtered products based on search (from prop)
    const filteredProducts = useMemo(() => {
        if (!searchQuery) return sortedProducts;
        return sortedProducts.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [sortedProducts, searchQuery]);

    // Show loading state
    if (isLoading) {
        return <ChartLoader />;
    }

    // Show empty state (only checks raw data, not filtered)
    if (products.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No products available</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header with Sortable Columns */}
            <div className="px-4 py-2 border-b-2 border-slate-200 bg-slate-50/50">
                <div className="grid grid-cols-12 gap-2 text-sm font-bold text-slate-600 uppercase tracking-wider">
                    {/* Product Name - Sortable */}
                    <button
                        onClick={() => handleSort('name')}
                        className="col-span-6 flex items-center gap-1.5 hover:text-brand-600 transition-colors"
                    >
                        <span>Product</span>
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
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <button
                            key={product.id}
                            onClick={() => onProductClick?.(product.id)}
                            className="w-full px-4 py-3 border-b border-slate-100 hover:bg-brand-50/50 transition-all duration-200 group text-left"
                        >
                            <div className="grid grid-cols-12 gap-2 items-center">
                                {/* Name */}
                                <div className="col-span-6 flex items-center gap-2">
                                    <span className="text-[14px] font-bold text-slate-800 truncate group-hover:text-brand-700 transition-colors">
                                        {product.name}
                                    </span>
                                    <ChevronRight
                                        size={14}
                                        className="text-slate-400 group-hover:text-brand-600 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                                    />
                                </div>

                                {/* Revenue */}
                                <div className="col-span-3 text-right">
                                    <span className="text-[14px] font-bold text-slate-800">{product.revenueDisplay}</span>
                                </div>

                                {/* Customers */}
                                <div className="col-span-3 text-right">
                                    <span className="text-[14px] font-semibold text-slate-600">
                                        {product.customers.toLocaleString()}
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
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
                </span>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-semibold">Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default ProductsList;