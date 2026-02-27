import React, { useState, useMemo } from 'react';
import { ChevronDown, Columns, Grid, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/classnames';

export interface CustomerRevenueRow {
    customer: string;
    customer_name: string;
    divisions?: string[];       // ✅ Business divisions (array)
    division_count?: number;    // ✅ Division count
    business_units?: string[];  // ✅ Business units (array)
    business_unit_count?: number; // ✅ Business unit count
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
    sortBy?: string;                                      
    sortOrder?: string;                                   
    data: CustomerRevenueRow[];
    totalItems: number;
    page: number;
    limit: number;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
    onBUFilterChange: (bu: string) => void;
    onProductFilterChange: (product: string) => void;
    onProductItemFilterChange: (item: string) => void;
    onSortByChange?: (sortBy: string) => void;           
    onSortOrderChange?: (sortOrder: string) => void;     
    onRowClick?: (customer: CustomerRevenueRow) => void;
    businessUnits?: string[];
    availableProducts?: string[];
    availableProductItems?: string[];
}

export const CustomerTable: React.FC<CustomerTableProps> = ({
    searchQuery,
    buFilter,
    productFilter,
    productItemFilter,
    sortBy,                              
    sortOrder,                           
    data,
    totalItems: externalTotalItems,
    page,
    limit,
    onPageChange,
    onLimitChange,
    onBUFilterChange,
    onProductFilterChange,
    onProductItemFilterChange,
    onSortByChange,                      // ✅ NEW
    onSortOrderChange,                   // ✅ NEW
    onRowClick,
    businessUnits = [],
    availableProducts = [],
    availableProductItems = []
}) => {
    const navigate = useNavigate();  // ✅ NEW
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

                // Handle array fields by joining and sorting
                if (sortConfig.key === 'divisions') {
                    aValue = a.divisions?.sort().join(', ') || '';
                    bValue = b.divisions?.sort().join(', ') || '';
                }

                if (sortConfig.key === 'business_units') {
                    aValue = a.business_units?.sort().join(', ') || '';
                    bValue = b.business_units?.sort().join(', ') || '';
                }

                if (sortConfig.key === 'products') {
                    aValue = a.products.sort().join(', ');
                    bValue = b.products.sort().join(', ');
                }

                if (sortConfig.key === 'product_items') {
                    aValue = a.product_items.sort().join(', ');
                    bValue = b.product_items.sort().join(', ');
                }

                // Handle numeric fields for proper numeric sorting
                if (['product_count', 'product_item_count', 'division_count', 'business_unit_count', 'total_revenue'].includes(sortConfig.key)) {
                    const aNum = typeof aValue === 'number' ? aValue : 0;
                    const bNum = typeof bValue === 'number' ? bValue : 0;
                    return sortConfig.direction === 'asc' ? aNum - bNum : bNum - aNum;
                }

                // String comparison for text fields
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
    }, [searchQuery, productFilter, productItemFilter, sortConfig, data]);

    // Use external total items (from pagination) for display, not the filtered local count
    const displayTotalItems = externalTotalItems;

    const formatCurrency = (val: number) => {
        if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
        if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow flex-1 flex flex-col">
            {/* Table Actions Header */}
            <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50/50 to-slate-50/30 backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-4 flex-wrap">
                    <div className="ml-auto flex gap-2 items-center">
                        <div className="flex gap-1.5 bg-slate-200/30 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('columns')}
                                className={cn(
                                    "px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all duration-200",
                                    viewMode === 'columns'
                                        ? "bg-white text-brand-700 shadow-sm"
                                        : "text-slate-600 hover:text-slate-900"
                                )}
                            >
                                Table
                            </button>
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn(
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all duration-200",
                                    viewMode === 'grid'
                                        ? "bg-white text-brand-700 shadow-sm"
                                        : "text-slate-600 hover:text-slate-900"
                                )}
                            >
                                <Grid size={12} />
                                Grid
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="flex items-center gap-8 text-sm">
                    <div>
                        <span className="text-[12px] text-slate-600">
                            Showing <strong className="text-slate-900 font-bold text-[13px]">{filteredData.length}</strong> of <strong className="text-slate-900 font-bold text-[13px]">{totalItems}</strong>
                        </span>
                    </div>
                </div>
            </div>

            {/* Table wrapper */}
            <div className="flex-1 overflow-auto custom-scrollbar flex flex-col">
                {data.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center py-32">
                        <div className="text-center">
                            <div className="text-[14px] font-light text-slate-400 uppercase tracking-[0.2em] mb-2">
                                No customers found
                            </div>
                            <div className="text-[12px] text-slate-400">Try adjusting your filters</div>
                        </div>
                    </div>
                ) : viewMode === 'columns' ? (
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-slate-50/80 backdrop-blur-sm border-b border-slate-200 z-10">
                            <tr>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[120px]" onClick={() => handleSort('customer')}>
                                    <div className="flex items-center gap-2">
                                        Account ID
                                        {sortConfig?.key === 'customer' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('customer_name')}>
                                    <div className="flex items-center gap-2">
                                        Account Name
                                        {sortConfig?.key === 'customer_name' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('divisions')}>
                                    <div className="flex items-center gap-2">
                                        Division
                                        {sortConfig?.key === 'divisions' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('business_units')}>
                                    <div className="flex items-center gap-2">
                                        Business Unit
                                        {sortConfig?.key === 'business_units' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[100px]" onClick={() => handleSort('division_count')}>
                                    <div className="flex items-center gap-2">
                                        Divisions
                                        {sortConfig?.key === 'division_count' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[100px]" onClick={() => handleSort('business_unit_count')}>
                                    <div className="flex items-center gap-2">
                                        Bus. Units
                                        {sortConfig?.key === 'business_unit_count' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[80px]" onClick={() => handleSort('product_count')}>
                                    <div className="flex items-center gap-2">
                                        Products
                                        {sortConfig?.key === 'product_count' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[80px]" onClick={() => handleSort('product_item_count')}>
                                    <div className="flex items-center gap-2">
                                        Items
                                        {sortConfig?.key === 'product_item_count' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('products')}>
                                    <div className="flex items-center gap-2">
                                        Products
                                        {sortConfig?.key === 'products' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('product_items')}>
                                    <div className="flex items-center gap-2">
                                        Product Items
                                        {sortConfig?.key === 'product_items' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-700 cursor-pointer hover:text-brand-600 transition-colors w-[140px]" onClick={() => handleSort('total_revenue')}>
                                    <div className="flex items-center gap-2">
                                        Total Revenue
                                        {sortConfig?.key === 'total_revenue' && <span className="text-brand-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
                                    </div>
                                </th>
                                <th className="px-6 py-4 w-[50px]"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.map((customer) => {
                                const isExpanded = expandedRows.has(customer.customer);

                                return (
                                    <React.Fragment key={customer.customer}>
                                        <tr
                                            className={`group cursor-pointer transition-all duration-200 ${isExpanded ? 'bg-brand-50/50' : 'hover:bg-slate-50/60'} border-l-4 border-l-transparent hover:border-l-brand-500`}
                                            onClick={(e) => toggleRow(customer.customer, e)}
                                        >
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[12px] font-semibold text-slate-600 tracking-wide font-mono">
                                                    {customer.customer}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigate(`/customer-intelligence/detail/${customer.customer}`);
                                                        onRowClick?.(customer);
                                                    }}
                                                    className="flex items-center gap-2 text-[13px] font-semibold text-slate-900 hover:text-brand-700 leading-tight transition-colors group-hover:text-brand-600"
                                                >
                                                    {customer.customer_name}
                                                    <ExternalLink size={13} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.divisions && customer.divisions.length > 0 ? (
                                                        customer.divisions.slice(0, 1).map(d => (
                                                            <span key={d} className="px-3 py-1.5 rounded-lg border text-[12px] font-medium whitespace-nowrap bg-purple-50 border-purple-200 text-purple-700">
                                                                {d}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-slate-400">—</span>
                                                    )}
                                                    {customer.divisions && customer.divisions.length > 1 && (
                                                        <span className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500">+{customer.divisions.length - 1}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.business_units && customer.business_units.length > 0 ? (
                                                        customer.business_units.slice(0, 1).map(bu => (
                                                            <span key={bu} className="px-3 py-1.5 rounded-lg border text-[12px] font-medium whitespace-nowrap bg-indigo-50 border-indigo-200 text-indigo-700">
                                                                {bu}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-slate-400">—</span>
                                                    )}
                                                    {customer.business_units && customer.business_units.length > 1 && (
                                                        <span className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500">+{customer.business_units.length - 1}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[13px] font-semibold text-slate-900 text-center">
                                                    {customer.division_count || 0}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[13px] font-semibold text-slate-900 text-center">
                                                    {customer.business_unit_count || 0}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[13px] font-semibold text-slate-900 text-center">
                                                    {customer.product_count || 0}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[13px] font-semibold text-slate-900 text-center">
                                                    {customer.product_item_count || 0}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.products.slice(0, 2).map(p => (
                                                        <span key={p} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap bg-blue-50 border-blue-200 text-blue-700">
                                                            {p}
                                                        </span>
                                                    ))}
                                                    {customer.products.length > 2 && (
                                                        <span className="px-2.5 py-1 text-[11px] font-medium text-slate-500">+{customer.products.length - 2}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.product_items.slice(0, 2).map(item => (
                                                        <span key={item} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap bg-emerald-50 border-emerald-200 text-emerald-700">
                                                            {item}
                                                        </span>
                                                    ))}
                                                    {customer.product_items.length > 2 && (
                                                        <span className="px-2.5 py-1 text-[11px] font-medium text-slate-500">+{customer.product_items.length - 2}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-middle">
                                                <div className="text-[14px] font-bold text-slate-900 tracking-tight">{formatCurrency(customer.total_revenue)}</div>
                                            </td>
                                            <td className="px-6 py-4 align-middle text-right">
                                                <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all shadow-sm group-hover:shadow-md">
                                                    <ChevronDown size={16} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <tr className="bg-gradient-to-b from-brand-50/30 to-slate-50/50 border-b border-brand-100">
                                                <td colSpan={12} className="p-0">
                                                    <div className="px-6 py-5 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
                                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                                            <div className="space-y-3">
                                                                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-600">Organization</div>
                                                                <div className="space-y-2">
                                                                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                                                                        <div className="text-[11px] text-slate-600 font-semibold uppercase mb-2">Divisions</div>
                                                                        <div className="flex flex-wrap gap-1.5">
                                                                            {customer.divisions && customer.divisions.length > 0 ? (
                                                                                customer.divisions.map(d => (
                                                                                    <span key={d} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium bg-purple-50 border-purple-200 text-purple-700">
                                                                                        {d}
                                                                                    </span>
                                                                                ))
                                                                            ) : (
                                                                                <span className="text-slate-400">—</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                                                                        <div className="text-[11px] text-slate-600 font-semibold uppercase mb-2">Business Units</div>
                                                                        <div className="flex flex-wrap gap-1.5">
                                                                            {customer.business_units && customer.business_units.length > 0 ? (
                                                                                customer.business_units.map(bu => (
                                                                                    <span key={bu} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium bg-indigo-50 border-indigo-200 text-indigo-700">
                                                                                        {bu}
                                                                                    </span>
                                                                                ))
                                                                            ) : (
                                                                                <span className="text-slate-400">—</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="space-y-3">
                                                                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-600">All Products</div>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {customer.products.map(p => (
                                                                        <span key={p} className="px-3 py-1.5 rounded-lg border text-[12px] font-medium bg-blue-50 border-blue-200 text-blue-700">
                                                                            {p}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="space-y-3">
                                                                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-600">All Product Items</div>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {customer.product_items.map(item => (
                                                                        <span key={item} className="px-3 py-1.5 rounded-lg border text-[12px] font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
                                                                            {item}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="space-y-3">
                                                                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-600">Revenue Metrics</div>
                                                                <div className="space-y-3">
                                                                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                                                                        <div className="text-[11px] text-slate-600 font-semibold uppercase mb-1">Total Revenue</div>
                                                                        <div className="text-[15px] font-bold text-brand-600">{formatCurrency(customer.total_revenue)}</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                                                                        <div className="text-[11px] text-slate-600 font-semibold uppercase mb-1">Avg Revenue</div>
                                                                        <div className="text-[15px] font-bold text-slate-900">{formatCurrency(customer.average_revenue)}</div>
                                                                    </div>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-6">
                        {filteredData.map((customer) => {
                            const isExpanded = expandedRows.has(customer.customer);

                            return (
                                <button
                                    key={customer.customer}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toggleRow(customer.customer, e);
                                    }}
                                    className="flex flex-col bg-white border border-slate-200 rounded-2xl p-5 hover:border-brand-400 hover:shadow-md transition-all duration-200 shadow-sm relative group text-left"
                                >
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-4 pb-3 border-b border-slate-100">
                                        <div className="flex-1 pr-2">
                                            <div className="text-[13px] font-bold text-slate-900 leading-tight mb-1 group-hover:text-brand-700 transition-colors">
                                                {customer.customer_name}
                                            </div>
                                            <div className="text-[11px] font-mono text-slate-500 mb-2">
                                                {customer.customer}
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {customer.divisions && customer.divisions.length > 0 && (
                                                    <>
                                                        {customer.divisions.slice(0, 1).map(d => (
                                                            <span key={d} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium bg-purple-50 border-purple-200 text-purple-700">
                                                                {d}
                                                            </span>
                                                        ))}
                                                        {customer.divisions.length > 1 && (
                                                            <span className="px-2.5 py-1 text-[10px] font-medium text-slate-500">+{customer.divisions.length - 1} div</span>
                                                        )}
                                                    </>
                                                )}
                                                {customer.business_units && customer.business_units.length > 0 && (
                                                    <>
                                                        {customer.business_units.slice(0, 1).map(bu => (
                                                            <span key={bu} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium bg-indigo-50 border-indigo-200 text-indigo-700">
                                                                {bu}
                                                            </span>
                                                        ))}
                                                        {customer.business_units.length > 1 && (
                                                            <span className="px-2.5 py-1 text-[10px] font-medium text-slate-500">+{customer.business_units.length - 1} bu</span>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Products */}
                                    <div className="mb-4">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2">Products</div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {customer.products.slice(0, 2).map(p => (
                                                <span key={p} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap bg-blue-50 border-blue-200 text-blue-700">
                                                    {p}
                                                </span>
                                            ))}
                                            {customer.products.length > 2 && (
                                                <span className="px-2.5 py-1 text-[11px] font-medium text-slate-500">+{customer.products.length - 2}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Product Items Preview */}
                                    <div className="mb-4">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2">Items</div>
                                        <div className="flex flex-wrap gap-1">
                                            {customer.product_items.slice(0, 3).map(item => (
                                                <span key={item} className="px-2 py-0.5 rounded-lg border text-[10px] font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
                                                    {item}
                                                </span>
                                            ))}
                                            {customer.product_items.length > 3 && (
                                                <span className="px-2 py-0.5 text-[10px] font-medium text-slate-500">+{customer.product_items.length - 3}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Revenue Section */}
                                    <div className="bg-gradient-to-br from-brand-50 to-blue-50 rounded-xl p-4 mb-4 border border-brand-100">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-1">Total Revenue</div>
                                                <div className="text-[14px] font-bold text-brand-700">{formatCurrency(customer.total_revenue)}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-1">Avg Revenue</div>
                                                <div className="text-[14px] font-bold text-slate-900">{formatCurrency(customer.average_revenue)}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details Button */}
                                    <div className="mt-auto flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 group-hover:bg-brand-50 transition-colors border border-slate-200 group-hover:border-brand-200">
                                        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-600">{isExpanded ? 'Hide Details' : 'View Details'}</span>
                                        <ChevronDown size={14} className={`text-slate-500 group-hover:text-brand-600 transition-all duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                                    </div>

                                    {/* Expanded Details */}
                                    {isExpanded && (
                                        <div className="mt-4 pt-4 border-t border-slate-200 animate-in slide-in-from-top-2 fade-in duration-200">
                                            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-600 mb-3">All Items ({customer.product_item_count})</div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {customer.product_items.map(item => (
                                                    <span key={item} className="px-2.5 py-1 rounded-lg border text-[11px] font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Pagination Footer */}
            {data.length > 0 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-gradient-to-r from-slate-50/50 to-slate-50/30 backdrop-blur-sm">
                    <div className="text-[12px] text-slate-600 font-medium">
                        Showing <span className="font-bold text-slate-900">{(page - 1) * limit + 1}–{Math.min(page * limit, displayTotalItems)}</span> of <span className="font-bold text-slate-900">{displayTotalItems}</span> customers
                    </div>
                    <div className="flex gap-2 items-center">
                        <button
                            onClick={() => onPageChange(Math.max(1, page - 1))}
                            disabled={page === 1}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 text-[14px] font-bold hover:border-brand-500 hover:text-brand-700 hover:bg-brand-50 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed bg-white"
                        >
                            ‹
                        </button>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-brand-200 rounded-lg">
                            <span className="text-[12px] text-slate-600">Page</span>
                            <span className="text-[13px] font-bold text-brand-700 min-w-[20px] text-center">{page}</span>
                        </div>
                        <button
                            onClick={() => onPageChange(page + 1)}
                            disabled={displayTotalItems > 0 && page * limit >= displayTotalItems}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 text-[14px] font-bold hover:border-brand-500 hover:text-brand-700 hover:bg-brand-50 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed bg-white"
                        >
                            ›
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
