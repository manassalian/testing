import React, { useState, useMemo } from 'react';
import { Search, Download } from 'lucide-react';
import { CustomerTable, CustomerRevenueRow } from '@/components/features/CustomerIntelligence/CustomerTable';
import { useCustomerAnalysisData } from '@/hooks/useCustomerAnalysis';

export const CustomerIntelligenceView: React.FC = () => {
    // --- Filter States ---
    const [searchQuery, setSearchQuery] = useState('');
    const [buFilter, setBUFilter] = useState('');
    const [productFilter, setProductFilter] = useState('');
    const [productItemFilter, setProductItemFilter] = useState('');

    // --- Pagination States ---
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(50);

    console.log('[CustomerIntelligenceView] PAGE STATE CHANGED TO:', page);

    // --- API Hook Integration ---
    const {
        customers,
        pagination,
        isLoading,
        error,
        prefetchNext
    } = useCustomerAnalysisData({
        page,
        limit,
        product: productFilter || undefined,           // ✅ NEW: Pass to API
        product_item: productItemFilter || undefined   // ✅ NEW: Pass to API
    });

    console.log('[CustomerIntelligenceView] Pagination:', {
        page,
        limit,
        totalRecords: pagination.totalRecords,
        totalPages: pagination.totalPages,
        hasNext: pagination.hasNext,
        customersCount: customers.length
    });

    console.log('[CustomerIntelligenceView] CUSTOMERS DATA:', {
        customersLength: customers.length,
        customers: customers,
        isLoading: isLoading,
        error: error
    });

    // Extract filter options locally from customer data
    const businessUnits = useMemo(() => {
        const units = new Set<string>();
        customers.forEach(c => {
            // Assuming customer data has bu info - adjust if needed
        });
        return Array.from(units);
    }, [customers]);

    const products = useMemo(() => {
        const prods = new Set<string>();
        customers.forEach(c => {
            c.products.forEach(p => prods.add(p));
        });
        return Array.from(prods).sort();
    }, [customers]);

    const productItems = useMemo(() => {
        const items = new Set<string>();
        customers.forEach(c => {
            c.product_items.forEach(i => items.add(i));
        });
        return Array.from(items).sort();
    }, [customers]);

    // Prefetch next page
    React.useEffect(() => {
        if (pagination.hasNext) {
            prefetchNext();
        }
    }, [pagination.hasNext, prefetchNext]);

    // ✅ FIXED: Only reset search filter (search is local-only now)
    // Product/item filters are handled by API and persist across pages
    React.useEffect(() => {
        setSearchQuery('');
        // ❌ Removed: setProductFilter('');
        // ❌ Removed: setProductItemFilter('');
    }, [page]);

    // ✅ UPDATED: Filter data locally (search only - product filters handled by API)
    const filteredData = useMemo(() => {
        let filtered = [...customers];

        // Only apply search filter locally (product filters are now handled by API)
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(c =>
                c.customer_name.toLowerCase().includes(query) ||
                c.customer.toLowerCase().includes(query)
            );
        }

        console.log('[CustomerIntelligenceView] FILTERED DATA (LOCAL SEARCH ONLY):', {
            customersCount: customers.length,
            filteredCount: filtered.length,
            searchQuery,
            apiFilters: { productFilter, productItemFilter }
        });

        return filtered;
    }, [customers, searchQuery]);

    // Calculate stats from filtered data
    const stats = useMemo(() => {
        const totalRevenue = filteredData.reduce((sum, c) => sum + c.total_revenue, 0);
        const avgRevenue = filteredData.length > 0 ? totalRevenue / filteredData.length : 0;
        return {
            totalRevenue,
            avgRevenue,
            customerCount: filteredData.length
        };
    }, [filteredData]);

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
                            <div className="text-xl font-bold text-slate-900 tracking-tight leading-none mb-0.5">{stats.customerCount}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Total Customers</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-brand-600 tracking-tight leading-none mb-0.5">{formatCurrency(stats.totalRevenue)}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Total Revenue</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-emerald-600 tracking-tight leading-none mb-0.5">{formatCurrency(stats.avgRevenue)}</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Avg Revenue</div>
                        </div>
                    </div>
                </div>

                {/* Search */}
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

                    <button
                        onClick={() => {
                            const csvContent = [
                                ['Account ID', 'Account Name', 'Products', 'Product Items', 'Total Revenue', 'Avg Revenue'],
                                ...filteredData.map(c => [
                                    c.customer,
                                    c.customer_name,
                                    c.products.join('; '),
                                    c.product_items.join('; '),
                                    c.total_revenue,
                                    c.average_revenue
                                ])
                            ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

                            const blob = new Blob([csvContent], { type: 'text/csv' });
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `customer-intelligence-${new Date().toISOString().split('T')[0]}.csv`;
                            a.click();
                        }}
                        className="group relative flex items-center gap-2 px-5 h-10 text-[11px] font-black rounded-xl transition-all duration-300 border bg-brand-200 border-brand-300 text-brand-900 hover:bg-brand-600 hover:text-white hover:border-brand-600 shadow-sm hover:shadow-brand-100 active:scale-95"
                    >
                        <Download className="group-hover:translate-y-0.5 transition-transform" size={14} />
                        <span className="uppercase tracking-wider">Export</span>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
                    </button>
                </div>

                {/* Table Component with Loading State */}
                <div className="relative flex-1 flex flex-col">
                    {/* Loading Overlay */}
                    {isLoading && (
                        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center rounded-lg z-50">
                            <div className="flex flex-col items-center gap-3">
                                <div className="relative w-10 h-10">
                                    <div className="absolute inset-0 rounded-full border-2 border-slate-200"></div>
                                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-600 border-r-brand-600 animate-spin"></div>
                                </div>
                                <span className="text-sm font-medium text-slate-600">Loading customers...</span>
                            </div>
                        </div>
                    )}

                    <CustomerTable
                        searchQuery={searchQuery}
                        buFilter={buFilter}
                        productFilter={productFilter}
                        productItemFilter={productItemFilter}
                        data={filteredData}
                        totalItems={pagination.totalRecords}
                        page={page}
                        limit={limit}
                        onPageChange={setPage}
                        onLimitChange={(newLimit: number) => { setLimit(newLimit); setPage(1); }}
                        onBUFilterChange={setBUFilter}
                        onProductFilterChange={(p) => { setProductFilter(p); setPage(1); }}
                        onProductItemFilterChange={(i) => { setProductItemFilter(i); setPage(1); }}
                        businessUnits={businessUnits}
                        availableProducts={products}
                        availableProductItems={productItems}
                    />
                </div>

            </div>
        </div>
    );
};
