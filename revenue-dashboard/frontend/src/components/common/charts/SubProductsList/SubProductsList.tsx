import React, { useState, useMemo } from 'react';
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { formatRevenue } from '@/utils/formatters';
import { useSubProductRevenueInProduct } from '@/hooks/useSubProductRevenueInProduct';

/**
 * SubProductsList - Interactive list of sub-products with drill-down capability
 * Shows key metrics for each sub-product with click-through navigation
 * PRD Section 5.3 - Product Dashboard Chart #1
 *
 * Uses real API data from:
 * POST /subscription_revenue/metrics?level=sub_product
 * Body: { "product_name": ["EG Care"] }
 */

interface SubProduct {
    id: string;
    name: string;
    revenue: number;
    revenueDisplay: string;
    customers: number;
    churnRisk: string | null; // Placeholder for future churn data
}

type SortField = 'name' | 'revenue' | 'customers' | 'churnRisk';
type SortDirection = 'asc' | 'desc';

interface SubProductsListProps {
    productName?: string | null;
    onSubProductClick?: (subProductId: string) => void;
}

const SubProductsList: React.FC<SubProductsListProps> = ({ productName, onSubProductClick }) => {
    console.log('[SubProductsList] Rendered with productName:', productName);

    // Fetch sub-products for this Product from API
    const { subProducts: apiSubProducts, isLoading } = useSubProductRevenueInProduct(productName);

    // Sorting state
    const [sortField, setSortField] = useState<SortField>('revenue');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    // Transform API data to component format
    const subProducts: SubProduct[] = useMemo(() => {
        if (!apiSubProducts || apiSubProducts.length === 0) return [];

        return apiSubProducts.map((subProduct) => ({
            id: subProduct.subProductName, // Use sub-product name as ID for drill-down
            name: subProduct.subProductName,
            revenue: subProduct.revenue,
            revenueDisplay: formatRevenue(subProduct.revenue),
            customers: subProduct.customers,
            churnRisk: null, // Placeholder - will be populated when churn API is ready
        }));
    }, [apiSubProducts]);

    // Sort sub-products
    const sortedSubProducts = useMemo(() => {
        const sorted = [...subProducts];

        sorted.sort((a, b) => {
            let aValue: any = a[sortField];
            let bValue: any = b[sortField];

            // Handle null values for churnRisk
            if (sortField === 'churnRisk') {
                if (aValue === null && bValue === null) return 0;
                if (aValue === null) return 1;
                if (bValue === null) return -1;
            }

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
    }, [subProducts, sortField, sortDirection]);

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

    // Show loading state
    if (isLoading) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="flex gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    <p className="text-sm font-semibold text-slate-500">Loading sub-products...</p>
                </div>
            </div>
        );
    }

    // Show empty state
    if (sortedSubProducts.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No sub-products available</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header with Sortable Columns */}
            <div className="px-4 py-3 border-b-2 border-slate-200 bg-slate-50">
                <div className="grid grid-cols-12 gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    {/* Sub-Product Name - Sortable */}
                    <button
                        onClick={() => handleSort('name')}
                        className="col-span-4 flex items-center gap-1.5 hover:text-blue-600 transition-colors"
                    >
                        <span>Sub-Product</span>
                        {renderSortIcon('name')}
                    </button>

                    {/* Revenue - Sortable */}
                    <button
                        onClick={() => handleSort('revenue')}
                        className="col-span-2 flex items-center justify-end gap-1.5 hover:text-blue-600 transition-colors"
                    >
                        <span>Revenue</span>
                        {renderSortIcon('revenue')}
                    </button>

                    {/* Customers - Sortable */}
                    <button
                        onClick={() => handleSort('customers')}
                        className="col-span-2 flex items-center justify-center gap-1.5 hover:text-blue-600 transition-colors"
                    >
                        <span>Customers</span>
                        {renderSortIcon('customers')}
                    </button>

                    {/* Churn Risk - Sortable (but no data yet) */}
                    <button
                        onClick={() => handleSort('churnRisk')}
                        className="col-span-4 flex items-center justify-center gap-1.5 hover:text-blue-600 transition-colors"
                    >
                        <span>Churn Risk</span>
                        {renderSortIcon('churnRisk')}
                    </button>
                </div>
            </div>

            {/* List - Scrollable */}
            <div className="flex-1 overflow-y-auto">
                {sortedSubProducts.map((subProduct) => (
                    <button
                        key={subProduct.id}
                        onClick={() => onSubProductClick?.(subProduct.id)}
                        className="w-full px-4 py-3.5 border-b border-slate-100 hover:bg-blue-50/50 transition-all duration-200 group"
                    >
                        <div className="grid grid-cols-12 gap-2 items-center">
                            {/* Name */}
                            <div className="col-span-4 flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-800 text-left truncate group-hover:text-blue-700 transition-colors">
                                    {subProduct.name}
                                </span>
                                <ChevronRight
                                    size={14}
                                    className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0"
                                />
                            </div>

                            {/* Revenue */}
                            <div className="col-span-2 text-right">
                                <span className="text-sm font-bold text-slate-800">{subProduct.revenueDisplay}</span>
                            </div>

                            {/* Customers */}
                            <div className="col-span-2 text-center">
                                <span className="text-sm font-semibold text-slate-600">
                                    {subProduct.customers.toLocaleString()}
                                </span>
                            </div>

                            {/* Churn Risk - Placeholder */}
                            <div className="col-span-4 text-center">
                                <span className="text-xs font-medium text-slate-400 italic">
                                    Pending Integration
                                </span>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Footer with Live Data Badge */}
            <div className="px-4 py-2 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                    {sortedSubProducts.length} {sortedSubProducts.length === 1 ? 'Sub-Product' : 'Sub-Products'}
                </span>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-semibold">Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default SubProductsList;
