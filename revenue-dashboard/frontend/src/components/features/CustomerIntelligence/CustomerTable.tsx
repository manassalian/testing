import React, { useState, useMemo } from 'react';
import { ChevronDown, Columns, Grid } from 'lucide-react';
import { cn } from '@/utils/classnames';
export interface ProductBreakdownType {
    name: string;
    revenue: number;
    itemsTotal: number;
    status: string;
    churnRisk: 'low' | 'medium' | 'high';
}

export interface CustomerType {
    id: string;
    name: string;
    type: string;
    since: string;
    revenue: number;
    revenueTrend: { type: 'up' | 'down'; value: number };
    churnRisk: 'low' | 'medium' | 'high';
    churnScoreProgress: number;
    itemsTotal: number;
    products: ProductBreakdownType[];
}

interface CustomerTableProps {
    searchQuery: string;
    productFilter: string;
    productItemFilter: string;
    revenueMin: string;
    revenueMax: string;
    churnRiskFilter: 'all' | 'low' | 'medium' | 'high';
    data: CustomerType[];
    totalItems: number;
    page: number;
    limit: number;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
}

// --- REMOVE THIS COMPONENT WHEN API IS READY ---
const UnderDevelopmentPlaceholder: React.FC = () => (
    <div className="flex-1 flex items-center justify-center py-32">
        <span className="text-[13px] font-medium text-slate-300 uppercase tracking-[0.3em] select-none">
            Under Development
        </span>
    </div>
);
// ------------------------------------------

export const CustomerTable: React.FC<CustomerTableProps> = ({
    searchQuery,
    productFilter,
    productItemFilter,
    revenueMin,
    revenueMax,
    churnRiskFilter,
    data,
    totalItems: externalTotalItems,
    page,
    limit,
    onPageChange,
    onLimitChange
}) => {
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

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            processed = processed.filter(c =>
                c.name.toLowerCase().includes(query) ||
                c.id.toLowerCase().includes(query)
            );
        }

        if (productFilter !== 'All Products') {
            processed = processed.filter(c => c.products.some(p => p.name === productFilter));
        }

        if (productItemFilter !== 'All Items') {
            // Simulated filter since mock data didn't strictly map items to dropdown
            // Just ensuring it runs some logic
            processed = processed.filter(c => c.products.some(p => p.name.includes(productItemFilter.split(' ')[0])));
        }

        if (revenueMin !== '') {
            processed = processed.filter(c => c.revenue >= Number(revenueMin));
        }

        if (revenueMax !== '') {
            processed = processed.filter(c => c.revenue <= Number(revenueMax));
        }

        if (churnRiskFilter !== 'all') {
            processed = processed.filter(c => c.churnRisk === churnRiskFilter);
        }

        if (sortConfig !== null) {
            processed.sort((a, b) => {
                let aValue: any = a[sortConfig.key as keyof CustomerType];
                let bValue: any = b[sortConfig.key as keyof CustomerType];

                if (sortConfig.key === 'products') {
                    aValue = a.products.map(p => p.name).sort().join(', ');
                    bValue = b.products.map(p => p.name).sort().join(', ');
                }

                if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }

        const filteredLength = processed.length;

        // Paginate locally
        const sliced = processed.slice((page - 1) * limit, page * limit);

        return { filteredData: sliced, totalItems: filteredLength };
    }, [searchQuery, productFilter, productItemFilter, revenueMin, revenueMax, churnRiskFilter, sortConfig, data, page, limit]);

    const getProductTagClass = (productName: string) => {
        if (productName.includes('Analytics')) return 'bg-brand-50 border-brand-200 text-brand-700';
        if (productName.includes('Cloud')) return 'bg-emerald-50 border-emerald-200 text-emerald-700';
        if (productName.includes('Pipeline')) return 'bg-amber-50 border-amber-200 text-amber-700';
        return 'bg-purple-50 border-purple-200 text-purple-700';
    };

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/50">
                <span className="text-[11px] text-slate-500 font-mono">
                    Showing <strong className="text-slate-900 font-bold">{data.length}</strong> of <strong className="text-slate-900 font-bold">{totalItems}</strong> customers
                </span>
                <div className="flex gap-2">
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

            {/* Table wrapper */}
            <div className="flex-1 overflow-auto custom-scrollbar flex flex-col">
                {/* --- REMOVE THIS CONDITIONAL WHEN API IS READY --- */}
                {data.length === 0 ? (
                    <UnderDevelopmentPlaceholder />
                ) : viewMode === 'columns' ? (
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-white shadow-[0_1px_0_var(--tw-shadow-color)] shadow-slate-200 z-10">
                            <tr>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors w-[110px]" onClick={() => handleSort('id')}>
                                    Account ID {sortConfig?.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('name')}>
                                    Account Name {sortConfig?.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors" onClick={() => handleSort('products')}>
                                    Product Name {sortConfig?.key === 'products' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors w-[120px]" onClick={() => handleSort('itemsTotal')}>
                                    Product Item Total {sortConfig?.key === 'itemsTotal' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:text-brand-600 transition-colors w-[140px]" onClick={() => handleSort('revenue')}>
                                    Total Revenue {sortConfig?.key === 'revenue' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 w-[150px]">
                                    Churn Risk
                                </th>
                                <th className="px-4 py-3 w-[60px]"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.map((customer) => {
                                const isExpanded = expandedRows.has(customer.id);
                                const isHighRisk = customer.churnRisk === 'high';

                                return (
                                    <React.Fragment key={customer.id}>
                                        <tr
                                            className={`group cursor-pointer transition-colors ${isExpanded ? 'bg-slate-50' : 'hover:bg-slate-50'} ${isHighRisk ? 'border-l-2 border-l-rose-500' : 'border-l-2 border-l-transparent'}`}
                                            onClick={(e) => toggleRow(customer.id, e)}
                                        >
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="font-mono text-[11px] font-semibold text-slate-500 tracking-wide">
                                                    <span className="text-brand-400 opacity-70">#</span>{customer.id.replace('#', '')}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-[13px] font-bold text-slate-900 leading-none mb-1 group-hover:text-brand-700 transition-colors">{customer.name}</div>

                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.products.map(p => (
                                                        <span key={p.name} className={`px-2 py-0.5 rounded border text-[10px] font-medium whitespace-nowrap ${getProductTagClass(p.name)}`}>
                                                            {p.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-xl font-bold text-slate-900 leading-none tracking-tight">{customer.itemsTotal}</div>
                                                <div className="text-[10px] text-slate-400 mt-0.5">items</div>
                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="text-[14px] font-bold text-slate-900 leading-none tracking-tight mb-1">{formatCurrency(customer.revenue)}</div>

                                            </td>
                                            <td className="px-4 py-3.5 align-middle">
                                                <div className="flex flex-col gap-1.5">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest w-fit border ${customer.churnRisk === 'low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                        customer.churnRisk === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                            'bg-rose-50 text-rose-700 border-rose-200'
                                                        }`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full bg-current ${customer.churnRisk === 'high' ? 'animate-pulse' : ''}`}></span>
                                                        {customer.churnRisk}
                                                    </span>
                                                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden w-[80px]">
                                                        <div className={`h-full rounded-full transition-all duration-500 bg-current ${customer.churnRisk === 'low' ? 'text-emerald-500' :
                                                            customer.churnRisk === 'medium' ? 'text-amber-500' :
                                                                'text-rose-500'
                                                            }`} style={{ width: `${customer.churnScoreProgress}%` }}></div>
                                                    </div>
                                                </div>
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
                                                <td colSpan={7} className="p-0 border-b border-slate-200">
                                                    <div className="p-5 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
                                                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Product Breakdown</div>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                                                            {customer.products.map((p, idx) => (
                                                                <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3.5 hover:border-brand-300 transition-colors shadow-sm">
                                                                    <div className="flex justify-between items-start mb-2">
                                                                        <span className="text-xs font-bold text-slate-900">{p.name}</span>
                                                                        <span className={`text-[13px] font-bold tracking-tight ${p.churnRisk === 'high' ? 'text-rose-600' : p.churnRisk === 'medium' ? 'text-amber-600' : 'text-brand-600'}`}>
                                                                            {formatCurrency(p.revenue)}
                                                                        </span>
                                                                    </div>

                                                                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-bold uppercase tracking-widest w-fit ${p.churnRisk === 'low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                                        p.churnRisk === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                                            'bg-rose-50 text-rose-700 border-rose-200'
                                                                        }`}>
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                                                        {p.churnRisk} Risk
                                                                    </span>
                                                                </div>
                                                            ))}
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
                            const isExpanded = expandedRows.has(customer.id);
                            const isHighRisk = customer.churnRisk === 'high';

                            return (
                                <div key={customer.id} className={`flex flex-col bg-white border rounded-xl p-5 hover:border-brand-500 transition-colors shadow-sm relative group ${isHighRisk ? 'ring-1 ring-rose-500' : 'border-slate-200'}`}>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 pr-2">
                                            <div className="text-[13px] font-bold text-slate-900 leading-none mb-1 group-hover:text-brand-700 transition-colors">{customer.name}</div>

                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-mono text-[11px] font-semibold text-slate-500 tracking-wide">
                                                <span className="text-brand-400 opacity-70">#</span>{customer.id.replace('#', '')}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {customer.products.map(p => (
                                            <span key={p.name} className={`px-2 py-0.5 rounded border text-[10px] font-medium whitespace-nowrap ${getProductTagClass(p.name)}`}>
                                                {p.name}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-end mb-4 bg-slate-50 rounded-lg p-3">
                                        <div>
                                            <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Total Items</div>
                                            <div className="text-xl font-bold text-slate-900 leading-none tracking-tight">{customer.itemsTotal}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Total Revenue</div>
                                            <div className="text-[14px] font-bold text-slate-900 leading-none tracking-tight mb-1">{formatCurrency(customer.revenue)}</div>

                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center mt-auto">
                                        <div className="flex flex-col gap-1.5 flex-1 pr-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${customer.churnRisk === 'low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                    customer.churnRisk === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                        'bg-rose-50 text-rose-700 border-rose-200'
                                                    }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full bg-current ${customer.churnRisk === 'high' ? 'animate-pulse' : ''}`}></span>
                                                    {customer.churnRisk}
                                                </span>
                                                <div className="text-[9px] uppercase tracking-widest font-semibold text-slate-400">Churn Risk</div>
                                            </div>
                                            <div className="h-1 bg-slate-100 rounded-full overflow-hidden w-full max-w-[120px]">
                                                <div className={`h-full rounded-full transition-all duration-500 bg-current ${customer.churnRisk === 'low' ? 'text-emerald-500' :
                                                    customer.churnRisk === 'medium' ? 'text-amber-500' :
                                                        'text-rose-500'
                                                    }`} style={{ width: `${customer.churnScoreProgress}%` }}></div>
                                            </div>
                                        </div>
                                        <button onClick={(e) => toggleRow(customer.id, e)} className="w-7 h-7 shrink-0 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all shadow-sm group-hover:border-slate-300">
                                            <ChevronDown size={14} className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                                        </button>
                                    </div>

                                    {/* Expanded Details inside Card */}
                                    {isExpanded && (
                                        <div className="mt-4 pt-4 border-t border-slate-200 animate-in slide-in-from-top-2 fade-in duration-200">
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Product Breakdown</div>
                                            <div className="flex flex-col gap-2">
                                                {customer.products.map((p, idx) => (
                                                    <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3 hover:border-brand-300 transition-colors shadow-sm flex flex-col gap-2">
                                                        <div className="flex justify-between items-start">
                                                            <span className="text-[11px] font-bold text-slate-900">{p.name}</span>
                                                            <span className={`text-[12px] font-bold tracking-tight ${p.churnRisk === 'high' ? 'text-rose-600' : p.churnRisk === 'medium' ? 'text-amber-600' : 'text-brand-600'}`}>
                                                                {formatCurrency(p.revenue)}
                                                            </span>
                                                        </div>
                                                        <div className="flex justify-between items-end">

                                                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[8px] font-bold uppercase tracking-widest ${p.churnRisk === 'low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                                p.churnRisk === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                                    'bg-rose-50 text-rose-700 border-rose-200'
                                                                }`}>
                                                                <span className="w-1 h-1 rounded-full bg-current"></span>
                                                                {p.churnRisk}
                                                            </span>
                                                        </div>
                                                    </div>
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
                    <div className="text-[13px] text-slate-500 font-mono">
                        Showing rows {(page - 1) * limit + 1}–{Math.min(page * limit, totalItems)} of {totalItems}
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={() => onPageChange(Math.max(1, page - 1))}
                            disabled={page === 1}
                            className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-500 font-mono text-[13px] hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-colors bg-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            ‹
                        </button>
                        <button className="w-7 h-7 rounded border border-brand-500 flex items-center justify-center text-brand-700 bg-brand-50 font-mono text-[13px] font-bold shadow-sm">{page}</button>
                        <button
                            onClick={() => onPageChange(page + 1)}
                            disabled={page * limit >= totalItems}
                            className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-500 font-mono text-[13px] hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-colors bg-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            ›
                        </button>
                    </div>
                    <div className="flex items-center gap-2 text-[13px] text-slate-500 font-mono">
                        Rows per page:
                        <select
                            value={limit}
                            onChange={(e) => onLimitChange(Number(e.target.value))}
                            className="bg-white border border-slate-200 rounded px-2 py-1 outline-none text-slate-900 cursor-pointer shadow-sm"
                        >
                            <option value={8}>8</option>
                            <option value={16}>16</option>
                            <option value={32}>32</option>
                            <option value={64}>64</option>
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
};
