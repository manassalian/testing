import React, { useState } from 'react';
import { Search, Filter, Download, Columns } from 'lucide-react';
import { CustomerTable, CustomerType } from '@/components/features/CustomerIntelligence/CustomerTable';
import { useCustomerIntelligence } from '@/hooks/useCustomerIntelligence';
import SelectionSelector from '@/components/common/widgets/Selector/SelectionSelector';

export const CustomerIntelligenceView: React.FC = () => {
    // --- Filter States ---
    const [searchQuery, setSearchQuery] = useState('');
    const [productFilter, setProductFilter] = useState('All Products');
    const [productItemFilter, setProductItemFilter] = useState('All Items');
    const [revenueMin, setRevenueMin] = useState<string>('');
    const [revenueMax, setRevenueMax] = useState<string>('');
    const [churnRiskFilter, setChurnRiskFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

    // --- Pagination States ---
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(8);

    const resetFilters = () => {
        setSearchQuery('');
        setProductFilter('All Products');
        setProductItemFilter('All Items');
        setRevenueMin('');
        setRevenueMax('');
        setChurnRiskFilter('all');
        setPage(1);
    };

    // --- API Hook Integration ---
    const {
        products,
        productItems,
        data,
        totalCustomers,
        totalRevenue,
        riskCounts,
        isLoading
    } = useCustomerIntelligence({
        searchQuery,
        productFilter,
        productItemFilter,
        revenueMin,
        revenueMax,
        churnRiskFilter,
        page,
        limit
    });

    const formatCurrency = (val: number) => {
        if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
        if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-slate-50 relative p-6 pt-4">
            <div className="max-w-[2500px] w-full mx-auto relative z-10 flex flex-col h-full">

                {/* Header */}
                <div className="flex items-end justify-between mb-4 pb-3 border-b border-slate-200">
                    <div>
                        <h1 className="text-2xl font-light text-slate-900 tracking-tight mb-0.5 font-serif">
                            Customer <span className="text-brand-600">Intelligence</span>
                        </h1>
                    </div>

                    <div className="flex gap-6">
                        <div className="text-right">
                            <div className="text-xl font-bold text-slate-900 tracking-tight leading-none mb-0.5">{totalCustomers}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Total Customers</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-brand-600 tracking-tight leading-none mb-0.5">{formatCurrency(totalRevenue)}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Total Revenue</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-amber-500 tracking-tight leading-none mb-0.5">{riskCounts.medium}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Medium Risk</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-rose-500 tracking-tight leading-none mb-0.5">{riskCounts.high}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">High Risk</div>
                        </div>
                    </div>
                </div>

                {/* Controls (Row 1) */}
                <div className="flex xl:flex-row flex-col gap-4 items-end mb-4 flex-wrap">
                    <div className="flex-1 min-w-[300px]">
                        <div className="flex items-center gap-3 bg-white border-2 border-slate-100 rounded-xl px-3 h-10 focus-within:border-brand-700 focus-within:ring-4 focus-within:ring-brand-700/10 transition-all shadow-sm hover:border-brand-200 hover:shadow-md cursor-text" onClick={() => (document.getElementById('customer-search-input') as HTMLInputElement)?.focus()}>
                            <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-tight whitespace-nowrap shrink-0">Search</span>
                            <div className="w-px h-4 bg-slate-200 shrink-0" />
                            <div className="flex items-center gap-2 w-full">
                                <Search size={12} className="text-slate-400 shrink-0" />
                                <input
                                    id="customer-search-input"
                                    type="text"
                                    placeholder="ID OR NAME"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-transparent border-none outline-none text-brand-800 text-[12px] font-extrabold uppercase tracking-tight w-full placeholder:text-slate-400 font-mono h-full"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 min-w-[200px]">
                        <SelectionSelector
                            label="Product"
                            value={productFilter === 'All Products' ? null : productFilter}
                            options={[
                                { id: 'All Products', name: 'ALL PRODUCTS' },
                                ...products.map(p => ({ id: p, name: p.toUpperCase() }))
                            ]}
                            onChange={(val) => { setProductFilter(val); setPage(1); }}
                        />
                    </div>

                    <div className="flex-1 min-w-[200px]">
                        <SelectionSelector
                            label="Product Items"
                            value={productItemFilter === 'All Items' ? null : productItemFilter}
                            options={[
                                { id: 'All Items', name: 'ALL ITEMS' },
                                ...productItems.map(i => ({ id: i, name: i.toUpperCase() }))
                            ]}
                            onChange={(val) => { setProductItemFilter(val); setPage(1); }}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => {
                                // Action driven by state
                            }}
                            className="flex items-center gap-1.5 px-4 h-10 rounded-xl border-2 border-brand-700 bg-brand-700 text-white text-[12px] font-extrabold uppercase tracking-tight hover:bg-brand-800 hover:border-brand-800 transition-all shadow-md hover:-translate-y-0.5"
                        >
                            <Filter size={14} />
                            Apply
                        </button>

                        <button
                            onClick={resetFilters}
                            className="flex items-center gap-1.5 px-4 h-10 rounded-xl border-2 border-rose-100 bg-white text-rose-600 text-[12px] font-extrabold uppercase tracking-tight hover:border-rose-300 hover:bg-rose-50 transition-all shadow-sm"
                        >
                            Reset
                        </button>
                    </div>
                </div>

                {/* Controls (Row 2) */}
                <div className="flex items-center gap-4 mb-5 flex-wrap">
                    <div className="flex items-center gap-3 bg-white border-2 border-slate-100 rounded-xl px-3 h-10 shadow-sm transition-all hover:border-brand-200">
                        <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-tight whitespace-nowrap shrink-0">Revenue Range</span>
                        <div className="w-px h-4 bg-slate-200 shrink-0" />
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono">$</span>
                                <input
                                    type="number"
                                    placeholder="MIN"
                                    value={revenueMin}
                                    onChange={(e) => { setRevenueMin(e.target.value); setPage(1); }}
                                    className="bg-slate-50 border border-slate-100 rounded-lg pl-5 pr-2 py-0.5 text-brand-800 text-[12px] font-extrabold w-[150px] outline-none focus:border-brand-500 transition-colors font-mono h-[26px]"
                                />
                            </div>
                            <span className="text-[10px] text-slate-400 font-bold opacity-50">—</span>
                            <div className="relative">
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono">$</span>
                                <input
                                    type="number"
                                    placeholder="MAX"
                                    value={revenueMax}
                                    onChange={(e) => { setRevenueMax(e.target.value); setPage(1); }}
                                    className="bg-slate-50 border border-slate-100 rounded-lg pl-5 pr-2 py-0.5 text-brand-800 text-[12px] font-extrabold w-[150px] outline-none focus:border-brand-500 transition-colors font-mono h-[26px]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white border-2 border-slate-100 rounded-xl px-3 h-10 shadow-sm transition-all hover:border-brand-200 flex-1 max-w-lg">
                        <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-tight whitespace-nowrap shrink-0">Churn Risk Level</span>
                        <div className="w-px h-4 bg-slate-200 shrink-0" />
                        <div className="flex items-center gap-1 w-full">
                            {(['all', 'low', 'medium', 'high'] as const).map((risk) => (
                                <button
                                    key={risk}
                                    onClick={() => { setChurnRiskFilter(risk); setPage(1); }}
                                    className={`flex-1 h-[26px] rounded-lg text-[10px] uppercase font-extrabold tracking-tight transition-all ${churnRiskFilter === risk
                                        ? 'bg-brand-700 text-white shadow-sm'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-brand-800'
                                        }`}
                                >
                                    {risk}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            console.log("Downloading CSV...", data);
                        }}
                        className="group relative flex items-center gap-2 px-5 h-10 text-[11px] font-black rounded-xl transition-all duration-300 border bg-brand-200 border-brand-300 text-brand-900 hover:bg-brand-600 hover:text-white hover:border-brand-600 shadow-sm hover:shadow-brand-100 ml-auto active:scale-95"
                    >
                        <Download className="group-hover:translate-y-0.5 transition-transform" size={14} />
                        <span className="uppercase tracking-wider">Export</span>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
                    </button>
                </div>

                {/* Table Component */}
                <CustomerTable
                    searchQuery={searchQuery}
                    productFilter={productFilter}
                    productItemFilter={productItemFilter}
                    revenueMin={revenueMin}
                    revenueMax={revenueMax}
                    churnRiskFilter={churnRiskFilter}
                    data={data}
                    totalItems={totalCustomers}
                    page={page}
                    limit={limit}
                    onPageChange={setPage}
                    onLimitChange={(newLimit: number) => { setLimit(newLimit); setPage(1); }}
                />

            </div>
        </div>
    );
};
