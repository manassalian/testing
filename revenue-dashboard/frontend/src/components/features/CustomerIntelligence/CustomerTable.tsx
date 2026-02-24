import React, { useState, useMemo } from 'react';
import { ChevronDown, Columns, Grid } from 'lucide-react';
import { cn } from '@/utils/classnames';

export interface CustomerRevenueRow {
    customer: string;
    customer_name: string;
    product_count: number;
    products: string[];
    product_item_count: number;
    product_items: string[];
    total_revenue: number;
    average_revenue: number;
}

interface CustomerTableProps {
    searchQuery: string;
    buFilter: string;
    productFilter: string;
    productItemFilter: string;
    data: CustomerRevenueRow[];
    totalItems: number;
    page: number;
    limit: number;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
    onBUFilterChange: (bu: string) => void;
    onProductFilterChange: (product: string) => void;
    onProductItemFilterChange: (item: string) => void;
    businessUnits?: string[];
    availableProducts?: string[];
    availableProductItems?: string[];
}

export const CustomerTable: React.FC<CustomerTableProps> = ({
    searchQuery,
    buFilter,
    productFilter,
    productItemFilter,
    data,
    totalItems: externalTotalItems,
    page,
    limit,
    onPageChange,
    onLimitChange,
    onBUFilterChange,
    onProductFilterChange,
    onProductItemFilterChange,
    businessUnits = [],
    availableProducts = [],
    availableProductItems = []
}) => {
    // ✅ DEBUG: Log what data prop we received
    console.log('[CustomerTable] PROPS RECEIVED:', {
        dataLength: data.length,
        dataFirstItem: data[0],
        totalItems: externalTotalItems,
        page,
        limit,
        searchQuery,
        productFilter,
        productItemFilter
    });

    const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);
    const [viewMode, setViewMode] = useState<'columns' | 'grid'>('columns');

    const toggleRow = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const newExpanded = new Set(expandedRows);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedRows(newExpanded);
    };

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'desc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setSortConfig({ key, direction });
    };

    const { filteredData, totalItems } = useMemo(() => {
        let processed = [...data];

        console.log('[CustomerTable] useMemo START:', { processedLength: processed.length, data_length: data.length });

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            processed = processed.filter(c =>
                c.customer_name.toLowerCase().includes(query) ||
                c.customer.toLowerCase().includes(query)
            );
            console.log('[CustomerTable] After search filter:', { processedLength: processed.length, searchQuery });
        }

        if (productFilter !== 'All Products' && productFilter) {
            processed = processed.filter(c => c.products.includes(productFilter));
            console.log('[CustomerTable] After product filter:', { processedLength: processed.length, productFilter });
        }

        if (productItemFilter !== 'All Items' && productItemFilter) {
            processed = processed.filter(c => c.product_items.includes(productItemFilter));
            console.log('[CustomerTable] After item filter:', { processedLength: processed.length, productItemFilter });
        }

        if (sortConfig !== null) {
            processed.sort((a, b) => {
                let aValue: any = a[sortConfig.key as keyof CustomerRevenueRow];
                let bValue: any = b[sortConfig.key as keyof CustomerRevenueRow];

                if (sortConfig.key === 'products') {
                    aValue = a.products.sort().join(', ');
                    bValue = b.products.sort().join(', ');
                }

                if (sortConfig.key === 'product_items') {
                    aValue = a.product_items.sort().join(', ');
                    bValue = b.product_items.sort().join(', ');
                }

                if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }

        const filteredLength = processed.length;

        // ✅ FIXED: Don't slice here - pagination is already handled by the parent component
        // The parent fetches only the current page from the API, so we should display
        // all data received without re-slicing it based on page/limit

        console.log('[CustomerTable] FINAL RESULT:', {
            processedLength: processed.length,
            filteredLength,
            page,
            limit,
            shouldNotSlice: 'Pagination already handled by parent'
        });

        return { filteredData: processed, totalItems: filteredLength };
    }, [searchQuery, productFilter, productItemFilter, buFilter, sortConfig, data]);

    // Use external total items (from pagination) for display, not the filtered local count
    const displayTotalItems = externalTotalItems;

    const formatCurrency = (val: number) => {
        if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
        if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col">
            {/* Filters Row */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50/50 flex-wrap">
                <div className="flex items-center gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">BU:</label>
                    <select
                        value={buFilter}
                        onChange={(e) => onBUFilterChange(e.target.value)}
                        className="bg-white border border-slate-200 rounded px-2 py-1 text-[10px] font-semibold outline-none text-slate-900 cursor-pointer shadow-sm hover:border-brand-300"
                    >
                        <option value="">All BUs</option>
                        {businessUnits.map(bu => (
                            <option key={bu} value={bu}>{bu}</option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Product:</label>
                    <select
                        value={productFilter}
                        onChange={(e) => onProductFilterChange(e.target.value)}
                        className="bg-white border border-slate-200 rounded px-2 py-1 text-[10px] font-semibold outline-none text-slate-900 cursor-pointer shadow-sm hover:border-brand-300"
                    >
                        <option value="">All Products</option>
                        {availableProducts.map(prod => (
                            <option key={prod} value={prod}>{prod}</option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Product Item:</label>
                    <select
                        value={productItemFilter}
                        onChange={(e) => onProductItemFilterChange(e.target.value)}
                        className="bg-white border border-slate-200 rounded px-2 py-1 text-[10px] font-semibold outline-none text-slate-900 cursor-pointer shadow-sm hover:border-brand-300"
                    >
                        <option value="">All Items</option>
                        {availableProductItems.map(item => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </div>

                <div className="ml-auto flex gap-2">
                    <button
                        onClick={() => setViewMode('columns')}
                        className={cn(
                            "px-2.5 py-1.5 rounded border text-[10px] font-semibold uppercase tracking-widest transition-colors shadow-sm",
                            viewMode === 'columns'
                                ? "bg-brand-50 border-brand-200 text-brand-700 font-bold"
                                : "bg-white border-slate-200 text-slate-600 hover:text-brand-600 hover:border-brand-500"
                        )}
                    >
                        Columns
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={cn(
                            "flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-[10px] font-semibold uppercase tracking-widest transition-colors shadow-sm",
                            viewMode === 'grid'
                                ? "bg-brand-50 border-brand-200 text-brand-700 font-bold"
                                : "bg-white border-slate-200 text-slate-600 hover:text-brand-600 hover:border-brand-500"
                        )}
                    >
                        <Grid size={11} />
                        Grid
                    </button>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/50">
                <span className="text-[11px] text-slate-500">
                    Showing <strong className="text-slate-900 font-bold">{filteredData.length}</strong> of <strong className="text-slate-900 font-bold">{totalItems}</strong> customers
                </span>
            </div>

            {/* Table wrapper */}
            <div className="flex-1 overflow-auto custom-scrollbar flex flex-col">
                {data.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center py-32">
                        <span className="text-[13px] font-medium text-slate-300 uppercase tracking-[0.3em] select-none">
                            No data available
                        </span>
                    </div>
                ) : viewMode === 'columns' ? (
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-white shadow-[0_1px_0_var(--tw-shadow-color)] shadow-slate-200 z-10">
                            <tr>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors w-[110px]" onClick={() => handleSort('customer')}>
                                    Account ID {sortConfig?.key === 'customer' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('customer_name')}>
                                    Account Name {sortConfig?.key === 'customer_name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('products')}>
                                    Product Name {sortConfig?.key === 'products' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('product_items')}>
                                    Product Items {sortConfig?.key === 'product_items' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors w-[140px]" onClick={() => handleSort('total_revenue')}>
                                    Total Revenue {sortConfig?.key === 'total_revenue' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 w-[60px]"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.map((customer) => {
                                const isExpanded = expandedRows.has(customer.customer);

                                return (
                                    <React.Fragment key={customer.customer}>
                                        <tr
                                            className={`group cursor-pointer transition-colors ${isExpanded ? 'bg-slate-50' : 'hover:bg-slate-50'} border-l-2 border-l-transparent`}
                                            onClick={(e) => toggleRow(customer.customer, e)}
                                        >
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-[11px] font-semibold text-slate-500 tracking-wide">
                                                    <span className="text-brand-400 opacity-70">#</span>{customer.customer}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-[13px] font-bold text-slate-900 leading-none group-hover:text-brand-700 transition-colors">{customer.customer_name}</div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.products.map(p => (
                                                        <span key={p} className="px-2 py-0.5 rounded border text-[10px] font-medium whitespace-nowrap bg-brand-50 border-brand-200 text-brand-700">
                                                            {p}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.product_items.map(item => (
                                                        <span key={item} className="px-2 py-0.5 rounded border text-[10px] font-medium whitespace-nowrap bg-emerald-50 border-emerald-200 text-emerald-700">
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-[14px] font-bold text-slate-900 leading-none tracking-tight">{formatCurrency(customer.total_revenue)}</div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle text-right">
                                                <button className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all shadow-sm group-hover:border-slate-300 mx-auto">
                                                    <ChevronDown size={14} className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <tr className="bg-slate-50/50">
                                                <td colSpan={6} className="p-0 border-b border-slate-200">
                                                    <div className="p-5 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                            <div>
                                                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Products ({customer.product_count})</div>
                                                                <div className="flex flex-wrap gap-1.5">
                                                                    {customer.products.map(p => (
                                                                        <span key={p} className="px-2 py-1 rounded border text-[9px] font-semibold bg-brand-50 border-brand-200 text-brand-700">
                                                                            {p}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Product Items ({customer.product_item_count})</div>
                                                                <div className="flex flex-wrap gap-1.5">
                                                                    {customer.product_items.map(item => (
                                                                        <span key={item} className="px-2 py-1 rounded border text-[9px] font-semibold bg-emerald-50 border-emerald-200 text-emerald-700">
                                                                            {item}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mt-4 pt-4 border-t border-slate-200">
                                                            <div className="grid grid-cols-2">
                                                                <div>
                                                                    <div className="text-[9px] text-slate-500 font-semibold uppercase mb-1">Total Revenue</div>
                                                                    <div className="text-[13px] font-bold text-slate-900">{formatCurrency(customer.total_revenue)}</div>
                                                                </div>
                                                                <div>
                                                                    <div className="text-[9px] text-slate-500 font-semibold uppercase mb-1">Average Revenue</div>
                                                                    <div className="text-[13px] font-bold text-slate-900">{formatCurrency(customer.average_revenue)}</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5">
                        {filteredData.map((customer) => {
                            const isExpanded = expandedRows.has(customer.customer);

                            return (
                                <div key={customer.customer} className="flex flex-col bg-white border border-slate-200 rounded-xl p-5 hover:border-brand-500 transition-colors shadow-sm relative group">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 pr-2">
                                            <div className="text-[13px] font-bold text-slate-900 leading-none mb-1 group-hover:text-brand-700 transition-colors">{customer.customer_name}</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="text-[11px] font-semibold text-slate-500 tracking-wide">
                                                <span className="text-brand-400 opacity-70">#</span>{customer.customer}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {customer.products.map(p => (
                                            <span key={p} className="px-2 py-0.5 rounded border text-[10px] font-medium whitespace-nowrap bg-brand-50 border-brand-200 text-brand-700">
                                                {p}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="bg-slate-50 rounded-lg p-3 mb-4">
                                        <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-2">Product Items ({customer.product_item_count})</div>
                                        <div className="flex flex-wrap gap-1">
                                            {customer.product_items.slice(0, 3).map(item => (
                                                <span key={item} className="px-1.5 py-0.5 rounded border text-[8px] font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
                                                    {item}
                                                </span>
                                            ))}
                                            {customer.product_items.length > 3 && (
                                                <span className="px-1.5 py-0.5 text-[8px] font-semibold text-slate-500">+{customer.product_items.length - 3} more</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end mb-4 bg-blue-50 rounded-lg p-3">
                                        <div>
                                            <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Total Revenue</div>
                                            <div className="text-[14px] font-bold text-slate-900 leading-none tracking-tight">{formatCurrency(customer.total_revenue)}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Avg Revenue</div>
                                            <div className="text-[12px] font-bold text-slate-900 leading-none">{formatCurrency(customer.average_revenue)}</div>
                                        </div>
                                    </div>

                                    <button onClick={(e) => toggleRow(customer.customer, e)} className="w-full mt-auto py-2 rounded border border-slate-200 flex items-center justify-center text-slate-500 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all shadow-sm font-semibold text-[10px] uppercase">
                                        {isExpanded ? 'Hide Details' : 'Show Details'}
                                        <ChevronDown size={14} className={`ml-2 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Expanded Details inside Card */}
                                    {isExpanded && (
                                        <div className="mt-4 pt-4 border-t border-slate-200 animate-in slide-in-from-top-2 fade-in duration-200">
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">All Product Items ({customer.product_item_count})</div>
                                            <div className="flex flex-wrap gap-1">
                                                {customer.product_items.map(item => (
                                                    <span key={item} className="px-2 py-1 rounded border text-[9px] font-semibold bg-emerald-50 border-emerald-200 text-emerald-700">
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Pagination Footer */}
            {data.length > 0 && (
                <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 bg-slate-50/50">
                    <div className="text-[13px] text-slate-500">
                        Showing rows {(page - 1) * limit + 1}–{Math.min(page * limit, displayTotalItems)} of {displayTotalItems}
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={() => onPageChange(Math.max(1, page - 1))}
                            disabled={page === 1}
                            className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-500 text-[13px] hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-colors bg-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            ‹
                        </button>
                        <button className="w-7 h-7 rounded border border-brand-500 flex items-center justify-center text-brand-700 bg-brand-50 text-[13px] font-bold shadow-sm">{page}</button>
                        <button
                            onClick={() => onPageChange(page + 1)}
                            disabled={displayTotalItems > 0 && page * limit >= displayTotalItems}
                            className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-500 text-[13px] hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-colors bg-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            ›
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
