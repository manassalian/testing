import React, { useState, useMemo, useEffect } from 'react';
import { Search, Download, X, Grid } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { CustomerTable, CustomerRevenueRow } from '@/components/features/CustomerIntelligence/CustomerTable';
import { useCustomerAnalysisData } from '@/hooks/useCustomerAnalysis';
import { fetchDistinctBusinessUnits } from '@/services/dimension';
import FilterSelect from '@/components/common/widgets/FilterSelect/FilterSelect';

export const CustomerIntelligenceView: React.FC = () => {
    // --- Filter States ---
    const [searchInput, setSearchInput] = useState('');                // Current input value
    const [appliedSearchQuery, setAppliedSearchQuery] = useState('');  // Applied search (via button)
    const [searchType, setSearchType] = useState<'id' | 'name'>('id'); // ✅ NEW: Search type selector
    const [buFilter, setBUFilter] = useState('');
    const [productFilter, setProductFilter] = useState('');
    const [productItemFilter, setProductItemFilter] = useState('');
    const [sortBy, setSortBy] = useState('total_revenue');           // ✅ NEW: Sort by field
    const [sortOrder, setSortOrder] = useState('desc');              // ✅ NEW: Sort order
    const [viewMode, setViewMode] = useState<'columns' | 'grid'>('columns'); // View mode toggle

    // --- Pagination States ---
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(50);

    // ✅ NEW: Fetch BU list from /dim/bu-dataset API
    const { data: businessUnitsList = [] } = useQuery({
        queryKey: ['business-units'],
        queryFn: () => fetchDistinctBusinessUnits(),
        staleTime: 30 * 60 * 1000, // 30 minutes
    });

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
        ...(appliedSearchQuery && (
            searchType === 'id'
                ? { customer_id: appliedSearchQuery }           // ✅ Search by Account ID
                : { customer_name: appliedSearchQuery }         // ✅ Search by Customer Name
        )),
        product: productFilter || undefined,
        product_item: productItemFilter || undefined,
        bu: buFilter || undefined,                             // ✅ BU filter
        sort_by: sortBy,                                       // ✅ Sort by field
        sort_order: sortOrder,                                 // ✅ Sort order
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

    // ✅ Extract filter options from actual customer data (only show what exists)
    const businessUnits = useMemo(() => {
        const units = new Set<string>();
        businessUnitsList.forEach((bu: any) => {
            const buName = bu?.bu_name || bu?.name;
            if (buName) units.add(buName);
        });
        return Array.from(units).sort();
    }, [businessUnitsList]);

    // ✅ Extract products from customer revenue data
    const products = useMemo(() => {
        const prods = new Set<string>();
        customers.forEach(c => {
            c.products.forEach(p => prods.add(p));
        });
        return Array.from(prods).sort();
    }, [customers]);

    // ✅ Extract product items from customer revenue data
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

    // ✅ Reset page when filters change (including search)
    React.useEffect(() => {
        setPage(1);
    }, [buFilter, sortBy, sortOrder, productFilter, productItemFilter, appliedSearchQuery, searchType]);

    // ✅ UPDATED: Use API-filtered data directly (all filtering via API)
    const filteredData = useMemo(() => {
        console.log('[CustomerIntelligenceView] API FILTERED DATA:', {
            customersCount: customers.length,
            appliedSearch: appliedSearchQuery,
            apiFilters: { buFilter, productFilter, productItemFilter, sortBy, sortOrder }
        });

        return customers;
    }, [customers, appliedSearchQuery, buFilter, productFilter, productItemFilter, sortBy, sortOrder]);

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
                        <h1 className="text-[36px] font-light text-slate-900 tracking-tight mb-0.5 font-serif">
                            Customer <span className="text-brand-600">Intelligence</span>
                        </h1>
                    </div>

                    <div className="flex gap-6">
                        <div className="text-right">
                            <div className="text-[24px] font-bold text-slate-900 tracking-tight leading-none mb-0.5">{stats.customerCount}</div>
                            <div className="text-[14px] text-slate-500 uppercase tracking-widest font-semibold">Total Customers</div>
                        </div>
                        <div className="text-right">
                            <div className="text-[24px] font-bold text-brand-600 tracking-tight leading-none mb-0.5">{formatCurrency(stats.totalRevenue)}</div>
                            <div className="text-[14px] text-slate-500 uppercase tracking-widest font-semibold">Total Revenue</div>
                        </div>
                        <div className="text-right">
                            <div className="text-[24px] font-bold text-emerald-600 tracking-tight leading-none mb-0.5">{formatCurrency(stats.avgRevenue)}</div>
                            <div className="text-[14px] text-slate-500 uppercase tracking-widest font-semibold">Avg Revenue</div>
                        </div>
                    </div>
                </div>

                {/* Unified Filter Bar */}
                <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 mb-4 shadow-sm hover:shadow-md transition-all duration-200">
                    {/* Row 1: Search + Export */}
                    <div className="flex flex-col md:flex-row gap-3 items-start md:items-end mb-5">
                        {/* Search Group */}
                        <div className="flex flex-1 gap-2 items-end min-w-0">
                            {/* Search Type Selector - wider to fit text */}
                            <div className="w-60">
                                <FilterSelect
                                    value={searchType}
                                    onChange={(val) => setSearchType(val as 'id' | 'name')}
                                    placeholder="Search type..."
                                    options={[
                                        { value: 'id', label: 'Search by ID' },
                                        { value: 'name', label: 'Search by Name' }
                                    ]}
                                />
                            </div>

                            {/* Search Input */}
                            <div className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 h-10 focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/20 focus-within:bg-white transition-all">
                                <Search size={16} className="text-slate-400 shrink-0" />
                                <input
                                    id="customer-search-input"
                                    type="text"
                                    placeholder={searchType === 'id' ? "e.g., Account-107693" : "e.g., Acme Corp"}
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && setAppliedSearchQuery(searchInput)}
                                    className="bg-transparent border-none outline-none text-slate-900 text-sm font-medium w-full placeholder:text-slate-400 h-full"
                                />
                                {searchInput && (
                                    <button
                                        onClick={() => setSearchInput('')}
                                        className="text-slate-400 hover:text-slate-600 transition-colors shrink-0"
                                        title="Clear search"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>

                            {/* Search Button */}
                            <button
                                onClick={() => setAppliedSearchQuery(searchInput)}
                                className="px-4 h-10 text-sm font-semibold rounded-lg transition-all duration-200 border bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300 active:scale-95 whitespace-nowrap"
                            >
                                <Search size={14} className="inline mr-2" />
                                Search
                            </button>

                            {/* Clear Search Button */}
                            {appliedSearchQuery && (
                                <button
                                    onClick={() => {
                                        setAppliedSearchQuery('');
                                        setSearchInput('');
                                    }}
                                    className="px-3 h-10 text-sm font-medium rounded-lg transition-all duration-200 border bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300 active:scale-95 whitespace-nowrap"
                                    title="Clear applied search"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Export Button */}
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
                            className="flex items-center gap-2 px-4 h-10 text-sm font-semibold rounded-lg transition-all duration-200 border bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 active:scale-95 whitespace-nowrap"
                        >
                            <Download size={14} />
                            <span>Export</span>
                        </button>
                    </div>

                    {/* Row 2: Data Filters */}
                    <div className="flex flex-col md:flex-row gap-3 items-start md:items-center mb-5">
                        <label className="text-sm font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">Data Filters:</label>

                        {/* Filters Container - proportional widths */}
                        <div className="flex flex-col md:flex-row gap-3 flex-1 w-full">
                            {/* BU Filter - 30% */}
                            <div className="flex-[30%] min-w-0 [&>div]:w-full [&>div>button]:w-full">
                                <FilterSelect
                                    value={buFilter}
                                    onChange={setBUFilter}
                                    placeholder="All BUs"
                                    options={[
                                        { value: '', label: 'All BUs' },
                                        ...businessUnitsList.map((bu: any) => ({
                                            value: bu.bu_name || bu.name,
                                            label: bu.bu_name || bu.name
                                        }))
                                    ]}
                                />
                            </div>

                            {/* Product Filter - 30% - Enabled only when BU is selected */}
                            <div className="flex-[30%] min-w-0 [&>div]:w-full [&>div>button]:w-full transition-opacity duration-200" style={{ opacity: buFilter ? 1 : 0.5, pointerEvents: buFilter ? 'auto' : 'none' }}>
                                <FilterSelect
                                    value={productFilter}
                                    onChange={(val) => { setProductFilter(val); setPage(1); }}
                                    placeholder={buFilter ? "All Products" : "Select BU first"}
                                    searchable
                                    options={[
                                        { value: '', label: 'All Products' },
                                        ...products.map(prod => ({
                                            value: prod,
                                            label: prod
                                        }))
                                    ]}
                                />
                            </div>

                            {/* Product Item Filter - 40% - Enabled only when Product is selected */}
                            <div className="flex-[40%] min-w-0 [&>div]:w-full [&>div>button]:w-full transition-opacity duration-200" style={{ opacity: productFilter ? 1 : 0.5, pointerEvents: productFilter ? 'auto' : 'none' }}>
                                <FilterSelect
                                    value={productItemFilter}
                                    onChange={(val) => { setProductItemFilter(val); setPage(1); }}
                                    placeholder={productFilter ? "All Items" : "Select Product first"}
                                    searchable
                                    options={[
                                        { value: '', label: 'All Items' },
                                        ...productItems.map(item => ({
                                            value: item,
                                            label: item
                                        }))
                                    ]}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Sort Controls & View Mode */}
                    <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                        <label className="text-sm font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">Sort:</label>

                        {/* Sort By Dropdown */}
                        <FilterSelect
                            value={sortBy}
                            onChange={setSortBy}
                            placeholder="Sort by..."
                            options={[
                                { value: 'total_revenue', label: 'By Revenue' },
                                { value: 'product_count', label: 'By Products' },
                                { value: 'product_item_count', label: 'By Items' },
                                { value: 'division_count', label: 'By Division Count' },
                                { value: 'business_unit_count', label: 'By Business Unit Count' },

                            ]}
                        />

                        {/* Sort Order Toggle */}
                        <div className="flex gap-1 bg-slate-100 border border-slate-200 rounded-lg p-1">
                            <button
                                onClick={() => setSortOrder('desc')}
                                title="Descending (Highest First)"
                                className={`px-3 py-1.5 text-sm font-bold rounded transition-all ${
                                    sortOrder === 'desc'
                                        ? 'bg-white text-brand-600 shadow-sm border border-brand-200'
                                        : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                ↓ High
                            </button>
                            <button
                                onClick={() => setSortOrder('asc')}
                                title="Ascending (Lowest First)"
                                className={`px-3 py-1.5 text-sm font-bold rounded transition-all ${
                                    sortOrder === 'asc'
                                        ? 'bg-white text-brand-600 shadow-sm border border-brand-200'
                                        : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                ↑ Low
                            </button>
                        </div>

                        {/* View Mode Toggle - Right Corner */}
                        <div className="flex gap-2 ml-auto items-center">
                            <label className="text-sm font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">View:</label>
                            <div className="flex gap-1 bg-slate-100 border border-slate-200 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('columns')}
                                    className={`px-3 py-1.5 text-sm font-bold rounded transition-all ${
                                        viewMode === 'columns'
                                            ? 'bg-white text-brand-600 shadow-sm border border-brand-200'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    Table
                                </button>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-bold transition-all ${
                                        viewMode === 'grid'
                                            ? 'bg-white text-brand-600 shadow-sm border border-brand-200'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    <Grid size={14} />
                                    Grid
                                </button>
                            </div>
                        </div>
                    </div>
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
                        searchQuery={appliedSearchQuery}
                        buFilter={buFilter}
                        productFilter={productFilter}
                        productItemFilter={productItemFilter}
                        sortBy={sortBy}
                        sortOrder={sortOrder}
                        data={filteredData}
                        totalItems={pagination.totalRecords}
                        page={page}
                        limit={limit}
                        viewMode={viewMode}
                        onPageChange={setPage}
                        onLimitChange={(newLimit: number) => { setLimit(newLimit); setPage(1); }}
                        onBUFilterChange={setBUFilter}
                        onProductFilterChange={(p) => { setProductFilter(p); setPage(1); }}
                        onProductItemFilterChange={(i) => { setProductItemFilter(i); setPage(1); }}
                        onSortByChange={setSortBy}
                        onSortOrderChange={setSortOrder}
                        businessUnits={businessUnits}
                        availableProducts={products}
                        availableProductItems={productItems}
                    />
                </div>

            </div>
        </div>
    );
};
