import React, { useState, useMemo } from 'react';
import {
    ChevronRight,
    UserCircle,
    ArrowLeft
} from 'lucide-react';

// --- Component Imports ---
import { InvestigationView } from '@components/features/Investigation';
import { Stage5Customer } from '@components/features/Stage5_Customer';
import Selector from '@/components/common/widgets/Selector/Selector';
import Sidebar from '@/components/common/layout/Sidebar';
import { enrichItemData } from '@/components/storage/widgets/ItemInsights';
import { useProductsInBU, useSubProducts, useProductItems, useBusinessUnits } from '@/hooks';
import { HIERARCHY_DATA } from './config/hierarchy';
import { useAuth } from '@/contexts/AuthContext';
import { LandingPage } from '@/components/features/Landing/LandingPage';

// DEBUG: Check data generation
import '@/mocks/data/dataStats';

// --- Types ---
type ScopeState = {
    buId: string | null;
    productId: string | null;
    subProductId: string | null;
    itemId: string | null;
    customerId: string | null;
};

// --- Main Application Wrapper ---

const App: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuth();

    // Navigation state
    const [activeView, setActiveView] = useState<'portfolio' | 'drilldown'>('portfolio');

    const [scope, setScopeState] = useState<ScopeState>({
        buId: null,
        productId: null,
        subProductId: null,
        itemId: null,
        customerId: null
    });

    const [timeWindow, setTimeWindow] = useState('1y');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);

    // --- Fetch Real BU Data from Revenue Metrics ---
    // Using POST /subscription_revenue/metrics?level=bu
    // Returns: bu_id, bu_name, total_revenue, total_customer, total_product, average_revenue
    const businessUnits = useBusinessUnits();

    // Transform BU data to match Selector format
    const buOptions = useMemo(() => {
        if (!businessUnits || businessUnits.length === 0) {
            console.warn('[App.tsx] No BU data available, falling back to HIERARCHY_DATA');
            return HIERARCHY_DATA;
        }
        return businessUnits.map(bu => ({
            id: bu.id,        // bu_id from API
            name: bu.name     // bu_name from API
        }));
    }, [businessUnits]);

    // --- Derived Data ---
    const currentBU = useMemo(() => buOptions.find(b => b.id === scope.buId), [scope.buId, buOptions]);

    const { data: rawProducts } = useProductsInBU(scope.buId);

    const productsInBU = useMemo(() => {
        if (!rawProducts) return [];
        return rawProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [rawProducts, searchQuery]);

    const adaptiveViewType = productsInBU.length > 6 ? 'dense' : 'visual';

    const { data: subItems } = useSubProducts(scope.productId);

    const { data: productItems } = useProductItems(scope.subProductId);

    const enrichedItemMetrics = useMemo(() => {
        if (productItems.length === 0) return [];
        return enrichItemData(productItems);
    }, [productItems]);

    // --- Actions ---
    const handleViewChange = (view: 'portfolio' | 'drilldown') => {
        setActiveView(view);
        if (view === 'portfolio') {
            // Reset scope when switching to portfolio view
            setScopeState({
                buId: null,
                productId: null,
                subProductId: null,
                itemId: null,
                customerId: null
            });
            setSearchQuery('');
        }
    };

    const updateScope = (key: keyof ScopeState, val: string | null) => {
        const newState = { ...scope, [key]: val || null };
        if (key === 'buId') {
            newState.productId = null; newState.subProductId = null; newState.itemId = null; newState.customerId = null;
            setSearchQuery('');
        } else if (key === 'productId') {
            newState.subProductId = null; newState.itemId = null; newState.customerId = null;
        } else if (key === 'subProductId') {
            newState.itemId = null; newState.customerId = null;
        }
        setScopeState(newState);
    };

    const canGoBack = scope.itemId || scope.subProductId || scope.productId || scope.buId;

    const goBack = () => {
        if (!canGoBack) return; // Prevent action if nowhere to go back to

        if (scope.itemId) updateScope('itemId', null);
        else if (scope.subProductId) updateScope('subProductId', null);
        else if (scope.productId) updateScope('productId', null);
        else if (scope.buId) updateScope('buId', null);
    };

    if (!isAuthenticated) {
        return <LandingPage />;
    }

    return (
        <div className="fixed inset-0 bg-slate-50 overflow-hidden text-slate-900 font-sans antialiased selection:bg-indigo-50">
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
                            <div className="ml-4 mt-3 space-y-4">
                                <Selector label="Business Unit" value={scope.buId} options={buOptions} onChange={(v: any) => updateScope('buId', v)} />
                                <Selector label="Product" value={scope.productId} options={productsInBU} onChange={(v: any) => updateScope('productId', v)} disabled={!scope.buId} />
                                <Selector label="Sub-Product" value={scope.subProductId} options={subItems} onChange={(v: any) => updateScope('subProductId', v)} disabled={!scope.productId} />
                                <Selector label="System Item" value={scope.itemId} options={productItems} onChange={(v: any) => updateScope('itemId', v)} disabled={!scope.subProductId} />
                            </div>
                        ) : undefined
                    }
                />

                <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden pastel-grid">
                    <header className="h-16 bg-transparent flex items-center px-10 justify-between shrink-0 sticky top-0 z-40">

                        {/* Navigation Breadcrumbs (Only show in Drilldown and when BU selected for cleaner look) */}
                        <div className="flex items-center gap-3 min-w-0 overflow-x-auto flex-1 no-scrollbar">
                            {activeView === 'drilldown' && scope.buId && (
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
                                    <button
                                        onClick={() => { updateScope('productId', null); }}
                                        className={`flex-shrink-0 max-w-[180px] truncate px-4 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-widest shadow-sm transition-colors cursor-pointer border ${scope.productId ? 'bg-white text-slate-500 hover:text-slate-900 border-slate-200 hover:border-slate-300' : 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-100'}`}
                                        title={currentBU?.name}
                                    >
                                        {currentBU?.name}
                                    </button>
                                    {scope.productId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                                            <button onClick={() => updateScope('subProductId', null)} className={`max-w-[200px] truncate px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-lg border shadow-sm transition-colors cursor-pointer ${scope.subProductId ? 'bg-white text-slate-500 hover:text-slate-900 border-slate-200' : 'bg-indigo-50 text-indigo-700 border-indigo-100'}`} title={productsInBU.find(p => p.id === scope.productId)?.name || scope.productId}>
                                                {productsInBU.find(p => p.id === scope.productId)?.name || scope.productId}
                                            </button>
                                        </div>
                                    )}
                                    {scope.subProductId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                                            <button onClick={() => updateScope('itemId', null)} className={`max-w-[200px] truncate px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-lg border shadow-sm transition-colors cursor-pointer ${scope.itemId ? 'bg-white text-slate-500 hover:text-slate-900 border-slate-200' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`} title={subItems.find(p => p.id === scope.subProductId)?.name || scope.subProductId}>
                                                {subItems.find(p => p.id === scope.subProductId)?.name || scope.subProductId}
                                            </button>
                                        </div>
                                    )}
                                    {scope.itemId && (
                                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300 flex-shrink-0 min-w-0">
                                            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                                            <div className="max-w-[200px] truncate px-4 py-1.5 bg-rose-50 text-rose-700 text-[11px] font-black uppercase tracking-widest rounded-lg border border-rose-100 shadow-sm" title={productItems.find(i => i.id === scope.itemId)?.name || scope.itemId}>
                                                {productItems.find(i => i.id === scope.itemId)?.name || scope.itemId}
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* User Profile & Actions */}
                        {/* User Profile & Actions */}
                        <div className="flex flex-col items-center flex-shrink-0 ml-4 gap-1">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm flex items-center justify-center text-indigo-700 font-bold text-sm" title="User Profile">
                                {user?.name?.charAt(0) || user?.preferred_username?.charAt(0) || <UserCircle size={24} />}
                            </div>
                            {user && (
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] font-bold text-slate-700 leading-tight">{user.name || user.preferred_username || 'User'}</span>
                                    <button onClick={logout} className="mt-1 px-3 py-0.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 rounded-full hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300">
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                        <InvestigationView
                            activeView={activeView}
                            scope={scope}
                            data={{
                                productsInBU,
                                timeWindow,
                                searchQuery,
                                adaptiveViewType,
                                subItems,
                                productItems,
                                enrichedItemMetrics
                            }}
                            actions={{
                                updateScope: updateScope as any,
                                setSearchQuery,
                                onCustomerSelect: setSelectedCustomer
                            }}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
