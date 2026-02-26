import React, { useState, useMemo, useEffect } from 'react';
import {
    ChevronRight,
    UserCircle,
    ArrowLeft
} from 'lucide-react';
import { Navigate, useLocation, useNavigate, matchPath } from 'react-router-dom';

// --- Component Imports ---
import { InvestigationView } from '@components/features/Investigation';
import { Stage5Customer } from '@components/features/Stage5_Customer';
import { CustomerIntelligenceView } from '@/components/features/CustomerIntelligence/CustomerIntelligenceView';
import { CustomerDetailView } from '@/components/features/CustomerIntelligence/CustomerDetailView';
import Selector from '@/components/common/widgets/Selector/Selector';
import Sidebar from '@/components/common/layout/Sidebar';
import { enrichItemData } from '@/components/storage/widgets/ItemInsights';
import { useProductsInBU, useSubProducts, useProductItems, useBusinessUnits } from '@/hooks';
import { useDistinctBusinessUnits } from '@/hooks/useDistinctBusinessUnits';
import { useDistinctProducts } from '@/hooks/useDistinctProducts';
import { useDistinctBusinessUnits } from '@/hooks/useDistinctBusinessUnits';
import { useDistinctProducts } from '@/hooks/useDistinctProducts';
import { useAuth } from '@/contexts/AuthContext';
import { LandingPage } from '@/components/features/Landing/LandingPage';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { useDivisions } from '@/hooks/hierarchy/useDivisions';
import { slugify } from '@/utils/slugs';

// DEBUG: Check data generation
import '@/mocks/data/dataStats';

// --- Types ---
type ScopeState = {
    divisionId: string | null;
    buId: string | null;
    productId: string | null;
    subProductId: string | null;
    itemId: string | null;
    customerId: string | null;
};

// --- Main Application Wrapper ---

const App: React.FC = () => {
    const { user, logout, isAuthenticated, loading } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // --- URL State Derivation ---
    const activeView = location.pathname.startsWith('/investigation') ? 'drilldown' : location.pathname.startsWith('/customer-intelligence/detail') ? 'customer-detail' : location.pathname.startsWith('/customer') ? 'customer' : 'portfolio';

    // Debug logging
    if (location.pathname.includes('customer-intelligence')) {
      console.log('[App.tsx] Pathname:', location.pathname);
      console.log('[App.tsx] activeView:', activeView);
    }

    // Route uses Slugs: /investigation/:divisionSlug?/:buSlug?/:productSlug?/:itemSlug?
    const insightsMatch = matchPath(
        { path: "/investigation/:divisionSlug?/:buSlug?/:productSlug?/:itemSlug?" },
        location.pathname
    );

    // Customer Detail Route: /customer-intelligence/detail/:customerId?productItem=...
    const customerDetailMatch = matchPath(
        { path: "/customer-intelligence/detail/:customerId" },
        location.pathname
    );

    const customerDetailParams = (customerDetailMatch?.params || {}) as { customerId?: string };
    const detailCustomerId = customerDetailParams.customerId || null;
    const detailBu = new URLSearchParams(location.search).get('bu') || undefined;
    const detailProduct = new URLSearchParams(location.search).get('product') || undefined;
    const detailProductItem = new URLSearchParams(location.search).get('productItem') || undefined;

    const params = (insightsMatch?.params || {}) as { divisionSlug?: string; buSlug?: string; productSlug?: string; itemSlug?: string };
    const divisionSlug = params.divisionSlug || null;
    const buSlug = params.buSlug || null;
    const productSlug = params.productSlug || null;
    const itemSlug = params.itemSlug || null;

    // --- Resolve Slugs to IDs ---
    // 0. Resolve Division ID from params.divisionSlug
    const divisions = useDivisions();
    const divisionOptions = useMemo(() => {
        if (!divisions || divisions.length === 0) return [];
        return divisions.map(div => ({ id: div.id, name: div.name }));
    }, [divisions]);

    const resolvedDivisionId = useMemo(() => {
        if (!divisionSlug) return null;
        const match = divisionOptions.find(d => slugify(d.name) === divisionSlug);
        return match ? match.id : null;
    }, [divisionSlug, divisionOptions]);

    // 1. Resolve BU ID from params.buSlug using Dimension API (faster)
    const { businessUnits: distinctBUs } = useDistinctBusinessUnits();
    const buOptions = useMemo(() => {
        if (!distinctBUs || distinctBUs.length === 0) return [];
        return distinctBUs.map(bu => ({ id: bu.bu_id, name: bu.bu_name }));
    }, [distinctBUs]);
        if (!distinctBUs || distinctBUs.length === 0) return [];
        return distinctBUs.map(bu => ({ id: bu.bu_id, name: bu.bu_name }));
    }, [distinctBUs]);

    const resolvedBuId = useMemo(() => {
        if (!buSlug) return null;
        const match = buOptions.find(b => slugify(b.name) === buSlug);
        return match ? match.id : null;
    }, [buSlug, buOptions]);

    // 2. Fetch Products using Dimension API (faster, gets full hierarchy)
    const { products: allProducts } = useDistinctProducts(resolvedBuId);

    // Extract unique main products for Product dropdown
    const rawProducts = useMemo(() => {
        if (!allProducts || allProducts.length === 0) return [];

        const uniqueProducts = new Map<string, { id: string; name: string }>();
        allProducts.forEach(p => {
            if (p.product_name && !uniqueProducts.has(p.product_name)) {
                uniqueProducts.set(p.product_name, {
                    id: p.product_name,
                    name: p.product_name
                });
            }
        });

        return Array.from(uniqueProducts.values());
    }, [allProducts]);

    // 3. Resolve Product ID from params.productSlug
    const resolvedProductId = useMemo(() => {
        if (!productSlug || !rawProducts) return null;
        const match = rawProducts.find(p => slugify(p.name) === productSlug);
        return match ? match.id : null;
    }, [productSlug, rawProducts]);

    // 4. Extract Product Items for selected Product from the full hierarchy (for sidebar selection)
    const productItemOptions = useMemo(() => {
        if (!resolvedProductId || !allProducts) return [];

        const uniqueItems = new Map<string, { id: string; name: string }>();
        allProducts
            .filter(p => p.product_name === resolvedProductId)
            .forEach(p => {
                if (p.product_item_name && !uniqueItems.has(p.product_item_name)) {
                    uniqueItems.set(p.product_item_name, {
                        id: p.product_item_name,
                        name: p.product_item_name
                    });
                }
            });

        return Array.from(uniqueItems.values());
    }, [resolvedProductId, allProducts]);

    // 5. Resolve Item ID from params.itemSlug
    const resolvedItemId = useMemo(() => {
        if (!itemSlug || !productItemOptions) return null;
        const match = productItemOptions.find(i => slugify(i.name) === itemSlug);
        return match ? match.id : null;
    }, [itemSlug, productItemOptions]);


    const scope = useMemo<ScopeState>(() => ({
        divisionId: resolvedDivisionId,
        buId: resolvedBuId,
        productId: resolvedProductId,
        subProductId: null, // Skipped in hierarchy
        itemId: resolvedItemId,
        customerId: null
    }), [resolvedDivisionId, resolvedBuId, resolvedProductId, resolvedItemId]);

    const [timeWindow, setTimeWindow] = useState('1y');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // --- Fetch Real BU Data from Revenue Metrics ---
    // Using POST /subscription_revenue/metrics?level=bu
    // Returns: bu_id, bu_name, total_revenue, total_customer, total_product, average_revenue
    // --- Fetch Real BU Data from Revenue Metrics ---
    // Using POST /subscription_revenue/metrics?level=bu
    // Returns: bu_id, bu_name, total_revenue, total_customer, total_product, average_revenue
    // Removed duplicate call, moved up for scope resolution logic

    // Transform BU data to match Selector format
    // Transform BU data to match Selector format
    // Moved up for scope resolution logic

    // --- Derived Data ---
    const currentDivision = useMemo(() => divisionOptions.find(d => d.id === scope.divisionId), [scope.divisionId, divisionOptions]);
    const currentBU = useMemo(() => buOptions.find(b => b.id === scope.buId), [scope.buId, buOptions]);

    // 1. Product Options for Sidebar (from Dimension API)
    const productOptions = useMemo(() => {
        if (!rawProducts) return [];
        return rawProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [rawProducts, searchQuery]);

    // 2. Enriched Product Data (with metrics) for Dashboard stages
    const { data: enrichedProducts } = useProductsInBU(scope.buId);

    const adaptiveViewType = enrichedProducts.length > 6 ? 'dense' : 'visual';

    const { data: subItems } = useSubProducts(scope.productId);

    // Fetch product items with metrics for dashboard display (separate from dropdown data)
    const { data: productItemsWithMetrics } = useProductItems(scope.productId);
    // Fetch product items with metrics for dashboard display (separate from dropdown data)
    const { data: productItemsWithMetrics } = useProductItems(scope.productId);

    const enrichedItemMetrics = useMemo(() => {
        if (!productItemsWithMetrics || productItemsWithMetrics.length === 0) return [];
        return enrichItemData(productItemsWithMetrics);
    }, [productItemsWithMetrics]);
        if (!productItemsWithMetrics || productItemsWithMetrics.length === 0) return [];
        return enrichItemData(productItemsWithMetrics);
    }, [productItemsWithMetrics]);

    // --- Store Sync ---
    const setSelectedBu = useSelectedBuStore(state => state.setSelectedBu);
    const clearSelectedBu = useSelectedBuStore(state => state.clearSelectedBu);
    const setSelectedDivision = useSelectedDivisionStore(state => state.setSelectedDivision);
    const clearSelectedDivision = useSelectedDivisionStore(state => state.clearSelectedDivision);

    useEffect(() => {
        if (scope.divisionId) {
            const division = divisionOptions.find(d => d.id === scope.divisionId);
            if (division) {
                setSelectedDivision(scope.divisionId, division.name);
            }
        } else if (!scope.divisionId && activeView === 'drilldown') {
            clearSelectedDivision();
        }
    }, [scope.divisionId, divisionOptions, setSelectedDivision, clearSelectedDivision, activeView]);

    useEffect(() => {
        if (scope.buId && currentBU) {
            setSelectedBu(currentBU.id, currentBU.name);
        } else if (!scope.buId && activeView === 'drilldown') {
            clearSelectedBu();
        }
    }, [scope.buId, currentBU, activeView, setSelectedBu, clearSelectedBu]);

    // --- Actions ---
    const handleViewChange = (view: 'portfolio' | 'drilldown' | 'customer') => {
        if (view === 'portfolio') {
            navigate('/portfolio');
            setSearchQuery('');
        } else if (view === 'customer') {
            navigate('/customer');
            setSearchQuery('');
        } else {
            navigate('/investigation');
        }
    };

    const updateScope = (key: keyof ScopeState, val: string | null) => {
        // Construct new path based on key and val (IDs)
        // We need to convert IDs to SLUGS for the URL
        let newDivisionSlug = divisionSlug;
        let newBuSlug = buSlug;
        let newProductSlug = productSlug;
        let newItemSlug = itemSlug;

        if (key === 'divisionId') {
            if (val) {
                const division = divisionOptions.find(d => d.id === val);
                newDivisionSlug = division ? slugify(division.name) : null;
            } else {
                newDivisionSlug = null;
            }
            newBuSlug = null;
            newProductSlug = null;
            newItemSlug = null;
            setSearchQuery('');
        }
        else if (key === 'buId') {
            if (val) {
                const bu = buOptions.find(b => b.id === val);
                newBuSlug = bu ? slugify(bu.name) : null;
            } else {
                newBuSlug = null;
            }
            newProductSlug = null;
            newItemSlug = null;
            setSearchQuery('');
        }
        else if (key === 'productId') {
            if (val && rawProducts) {
                const prod = rawProducts.find(p => p.id === val);
                newProductSlug = prod ? slugify(prod.name) : null;
            } else {
                newProductSlug = null;
            }
            newItemSlug = null;
        }
        else if (key === 'itemId') {
            if (val && productItemOptions) {
                const item = productItemOptions.find(i => i.id === val);
                newItemSlug = item ? slugify(item.name) : null;
            } else {
                newItemSlug = null;
            }
        }

        let path = '/investigation';
        if (newDivisionSlug) path += `/${newDivisionSlug}`;
        if (newBuSlug) path += `/${newBuSlug}`;
        if (newProductSlug) path += `/${newProductSlug}`;
        if (newItemSlug) path += `/${newItemSlug}`;

        navigate(path);
    };

    const canGoBack = scope.itemId || scope.productId || scope.buId || scope.divisionId;

    const goBack = () => {
        if (!canGoBack) return; // Prevent action if nowhere to go back to

        if (scope.itemId) updateScope('itemId', null);
        else if (scope.productId) updateScope('productId', null);
        else if (scope.buId) updateScope('buId', null);
        else if (scope.divisionId) updateScope('divisionId', null);
    };

    if (loading) {
        return null;
    }

    if (!isAuthenticated) {
        return <LandingPage />;
    }

    // Redirect root to portfolio
    if (location.pathname === '/') {
        return <Navigate to="/portfolio" replace />;
    }

    return (
        <div className="fixed inset-0 bg-slate-50 overflow-hidden text-slate-900 antialiased selection:bg-indigo-50">
            <div
                className="flex origin-top-left transition-all duration-500"
                style={{
                    width: '153.85vw',
                    height: '153.85vh',
                    transform: 'scale(0.65)'
                }}
            >

                {/* Level 5 Customer Inspector Overlay */}
                <Stage5Customer customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />

                {/* New Sidebar Navigation */}
                <Sidebar
                    activeView={activeView}
                    onViewChange={handleViewChange}
                    drillDownSelectors={
                        activeView === 'drilldown' ? (
                            <div className="ml-2 mt-1 space-y-3">
                                <Selector label="Division" value={scope.divisionId} options={divisionOptions} onChange={(v: any) => updateScope('divisionId', v)} />
                                <Selector label="Business Unit" value={scope.buId} options={buOptions} onChange={(v: any) => updateScope('buId', v)} disabled={!scope.divisionId} />
                                <Selector label="Product" value={scope.productId} options={productOptions} onChange={(v: any) => updateScope('productId', v)} disabled={!scope.buId} />
                                {/* Sub-Product Selector Removed */}
                                <Selector label="Product Item" value={scope.itemId} options={productItemOptions} onChange={(v: any) => updateScope('itemId', v)} disabled={!scope.productId} />
                            </div>
                        ) : undefined
                    }
                />

                <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden pastel-grid">
                    <header className="h-16 bg-transparent flex items-center px-10 justify-between shrink-0 sticky top-0 z-40">

                        {/* Navigation Breadcrumbs (Only show in Drilldown and when BU selected for cleaner look) */}
                        <div className="flex items-center gap-3 min-w-0 overflow-x-auto flex-1 no-scrollbar">
                            {/* NEW: Overall Portfolio Header */}
                            {activeView === 'portfolio' && (
                                <h1 className="text-2xl font-black text-brand-900 tracking-tight">OVERALL PORTFOLIO</h1>
                            )}

                            {activeView === 'drilldown' && (scope.divisionId || scope.buId) && (
                                <>
                                    <button
                                        onClick={goBack}
                                        disabled={!canGoBack}
                                        className={`p-2 rounded-lg transition-all border flex-shrink-0 ${canGoBack
                                            ? 'hover:bg-slate-50 text-slate-400 hover:text-slate-900 border-transparent hover:border-slate-200 cursor-pointer'
                                            : 'text-slate-200 border-transparent cursor-not-allowed opacity-40'
                                            }`}
                                        title="Go back"
                                    >
                                        <ArrowLeft size={18} />
                                    </button>
                                    {scope.divisionId && (
                                        <button
                                            onClick={() => { updateScope('buId', null); }}
                                            className={`flex-shrink-0 max-w-[180px] truncate px-4 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-widest shadow-sm transition-all cursor-pointer border ${scope.buId ? 'bg-white text-brand-900 hover:text-brand-700 border-brand-100 hover:border-brand-200' : 'bg-brand-800 text-white border-brand-800 shadow-xl shadow-brand-100'}`}
                                            title={currentDivision?.name}
                                        >
                                            {currentDivision?.name}
                                        </button>
                                    )}
                                    {scope.divisionId && scope.buId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                                            <button
                                                onClick={() => { updateScope('productId', null); }}
                                                className={`flex-shrink-0 max-w-[180px] truncate px-4 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-widest shadow-sm transition-all cursor-pointer border ${scope.productId ? 'bg-white text-brand-900 hover:text-brand-700 border-brand-100 hover:border-brand-200' : 'bg-brand-700 text-white border-brand-700 shadow-xl shadow-brand-100'}`}
                                                title={currentBU?.name}
                                            >
                                                {currentBU?.name}
                                            </button>
                                        </div>
                                    )}
                                    {scope.productId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                                            <button onClick={() => updateScope('itemId', null)} className={`max-w-[200px] truncate px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-lg border shadow-sm transition-all cursor-pointer ${scope.itemId ? 'bg-white text-brand-700 hover:text-brand-900 border-brand-100' : 'bg-brand-500 text-white border-brand-500 shadow-xl shadow-brand-100'}`} title={productOptions.find((p: any) => p.id === scope.productId)?.name || scope.productId}>
                                                {productOptions.find((p: any) => p.id === scope.productId)?.name || scope.productId}
                                            </button>
                                        </div>
                                    )}
                                    {/* Sub-Product Breadcrumb Removed */}
                                    {scope.itemId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-brand-300 flex-shrink-0" />
                                            <div className="max-w-[200px] truncate px-4 py-1.5 bg-brand-200 text-brand-900 text-[11px] font-black uppercase tracking-widest rounded-lg border border-brand-300 shadow-sm" title={productItemOptions.find(i => i.id === scope.itemId)?.name || scope.itemId}>
                                                {productItemOptions.find(i => i.id === scope.itemId)?.name || scope.itemId}
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* User Profile & Actions Dropdown */}
                        <div className="relative ml-4">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center gap-2 group focus:outline-none"
                            >
                                <div className="w-8 h-8 rounded-full bg-brand-100/40 border border-brand-200 shadow-sm flex items-center justify-center text-brand-700 font-bold text-xs group-hover:bg-brand-100 transition-colors">
                                    {(user?.name || user?.preferred_username || 'U').charAt(0).toUpperCase()}
                                </div>
                                <div className="flex flex-col items-start">
                                    <span className="text-xs font-bold text-brand-900 group-hover:text-brand-700 transition-colors">
                                        {user?.name ? user.name.split(' ')[0] : (user?.preferred_username || 'User')}
                                    </span>
                                </div>
                                <ChevronRight
                                    size={14}
                                    className={`text-brand-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-90' : 'rotate-0'}`}
                                />
                            </button>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                                    <div className="px-3 py-2 border-b border-slate-50 mb-1">
                                        <p className="text-sm font-bold text-slate-900 truncate">{user?.name || 'User'}</p>
                                        <p className="text-[10px] font-medium text-slate-400 truncate">{user?.email || user?.preferred_username}</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setIsDropdownOpen(false);
                                            logout();
                                        }}
                                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                        {activeView === 'customer-detail' && console.log('[App.tsx] Rendering CustomerDetailView with customerId:', detailCustomerId, 'productItem:', detailProductItem)}
                        {activeView === 'customer' && console.log('[App.tsx] Rendering CustomerIntelligenceView')}
                        {activeView === 'customer-detail' ? (
                            <CustomerDetailView customerId={detailCustomerId} bu={detailBu} product={detailProduct} productItem={detailProductItem} />
                        ) : activeView === 'customer' ? (
                            <CustomerIntelligenceView />
                        ) : (
                            <InvestigationView
                                activeView={activeView as 'portfolio' | 'drilldown'}
                                scope={scope}
                                data={{
                                    productsInBU: enrichedProducts,
                                    timeWindow,
                                    searchQuery,
                                    adaptiveViewType,
                                    subItems,
                                    productItems: productItemsWithMetrics,
                                    enrichedItemMetrics
                                }}
                                actions={{
                                    updateScope: updateScope as any,
                                    setSearchQuery,
                                    onCustomerSelect: setSelectedCustomer
                                }}
                            />
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
