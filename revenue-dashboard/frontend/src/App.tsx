import React, { useState, useMemo } from 'react';
import {
    ChevronRight,
    ChevronDown,
    Filter,
    Search,
    Activity,
    Users,
    Box,
    AlertCircle,
    ArrowRight,
    TrendingUp,
    MoreHorizontal,
    Info,
    Globe,
    ArrowUpRight,
    ArrowDownRight,
    Zap,
    BarChart3,
    Calendar,
    UserCircle,
    ArrowLeft
} from 'lucide-react';

// --- Component Imports ---
import { InvestigationView } from '@components/features/Investigation';
import { Stage5Customer } from '@components/features/Stage5_Customer';
import Selector from '@/components/common/widgets/Selector/Selector';
import { enrichItemData } from '@components/features/Stage3_SubProduct/ItemInsights';
import { HIERARCHY_DATA } from './config/hierarchy';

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
    const [scope, setScopeState] = useState<ScopeState>({
        buId: null,
        productId: null,
        subProductId: null,
        itemId: null,
        customerId: null
    });

    const [timeWindow, setTimeWindow] = useState('1y');
    const [healthStatus, setHealthStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);

    // --- Derived Data ---
    const currentBU = useMemo(() => HIERARCHY_DATA.find(b => b.id === scope.buId), [scope.buId]);

    const productsInBU = useMemo(() => {
        if (!currentBU) return [];
        return currentBU.products.map((p, idx) => ({
            ...p,
            revenue: `$${(2.5 - (idx * 0.1)).toFixed(1)}M`,
            churn: `${(Math.random() * 8 + 1).toFixed(1)}%`,
            share: Math.floor(Math.random() * 40 + 10),
            trend: Math.random() > 0.7 ? 'risk' : 'good',
            isNew: idx === 0 && currentBU.products.length > 5
        })).filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [currentBU, searchQuery]);

    const adaptiveViewType = productsInBU.length > 6 ? 'dense' : 'visual';

    const subItems = useMemo(() => {
        if (!scope.productId) return [];
        return Array.from({ length: 8 }).map((_, i) => ({
            id: `sub-${i}`,
            name: `${scope.productId}-Module-${String.fromCharCode(65 + i)}`,
            revenue: Math.random() * 20,
            risk: Math.random() * 100
        }));
    }, [scope.productId]);

    const productItems = useMemo(() => {
        if (!scope.subProductId) return [];
        return Array.from({ length: 12 }).map((_, i) => ({
            id: `item-${i}`,
            name: `${scope.subProductId}-Item-${i + 1}`,
            revenue: Math.random() * 5,
            risk: Math.random() * 100
        }));
    }, [scope.subProductId]);

    const enrichedItemMetrics = useMemo(() => {
        if (productItems.length === 0) return [];
        return enrichItemData(productItems);
    }, [productItems]);

    // --- Actions ---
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

                {/* Sidebar / Control Plane */}
                <aside className="w-[15%] h-full bg-indigo-50/20 border-r border-slate-200 flex flex-col shrink-0 z-50 pastel-grid">
                    <div className="p-5 border-b border-slate-100 flex items-center gap-3 bg-white/40 backdrop-blur-sm">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-slate-200 p-2">
                            <img src="/assets/logo.png" alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black uppercase tracking-tighter leading-none text-slate-800">Insights</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-8">
                        <div className="space-y-6">
                            <Selector label="Business Unit" value={scope.buId} options={HIERARCHY_DATA} onChange={(v: any) => updateScope('buId', v)} />
                            <Selector label="Product" value={scope.productId} options={productsInBU} onChange={(v: any) => updateScope('productId', v)} disabled={!scope.buId} />
                            <Selector label="Sub-Product" value={scope.subProductId} options={subItems} onChange={(v: any) => updateScope('subProductId', v)} disabled={!scope.productId} />
                            <Selector label="System Item" value={scope.itemId} options={productItems} onChange={(v: any) => updateScope('itemId', v)} disabled={!scope.subProductId} />
                        </div>

                        <div className={`space-y-8 transition-opacity duration-300 ${!scope.buId ? 'opacity-30 grayscale pointer-events-none' : ''}`}>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none ml-1">Diagnostic Range</label>
                                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100/50 rounded-lg border border-slate-200/50">
                                    {['3m', '6m', '1y', 'all'].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTimeWindow(t)}
                                            className={`py-2 text-[11px] font-black uppercase rounded-md transition-all ${timeWindow === t ? 'bg-white shadow-sm border border-slate-200 text-indigo-700' : 'text-slate-400 hover:text-slate-600'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </aside>

                {/* Main Canvas */}
                <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden pastel-grid">
                    {scope.buId && (
                        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-10 justify-between shrink-0 sticky top-0 z-40">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={goBack}
                                    disabled={!canGoBack}
                                    className={`p-2 mr-2 rounded-lg transition-all border ${canGoBack
                                            ? 'hover:bg-slate-50 text-slate-400 hover:text-slate-900 border-transparent hover:border-slate-200 cursor-pointer'
                                            : 'text-slate-200 border-transparent cursor-not-allowed opacity-40'
                                        }`}
                                    title="Go back"
                                >
                                    <ArrowLeft size={18} />
                                </button>
                                <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 rounded-lg text-white text-[11px] font-black uppercase tracking-widest shadow-xl shadow-slate-100">
                                    {currentBU?.name}
                                </div>
                                {scope.productId && (
                                    <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300">
                                        <ChevronRight size={18} className="text-slate-300" />
                                        <button onClick={() => updateScope('productId', scope.productId)} className={`px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-lg border shadow-sm transition-colors ${scope.subProductId ? 'bg-white text-slate-500 hover:text-slate-900 border-slate-200' : 'bg-indigo-50 text-indigo-700 border-indigo-100'}`}>
                                            {productsInBU.find(p => p.id === scope.productId)?.name || scope.productId}
                                        </button>
                                    </div>
                                )}
                                {scope.subProductId && (
                                    <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300">
                                        <ChevronRight size={18} className="text-slate-300" />
                                        <button onClick={() => updateScope('subProductId', scope.subProductId)} className={`px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-lg border shadow-sm transition-colors ${scope.itemId ? 'bg-white text-slate-500 hover:text-slate-900 border-slate-200' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                                            {subItems.find(p => p.id === scope.subProductId)?.name || scope.subProductId}
                                        </button>
                                    </div>
                                )}
                                {scope.itemId && (
                                    <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left duration-300">
                                        <ChevronRight size={18} className="text-slate-300" />
                                        <div className="px-4 py-1.5 bg-rose-50 text-rose-700 text-[11px] font-black uppercase tracking-widest rounded-lg border border-rose-100 shadow-sm">
                                            {productItems.find(i => i.id === scope.itemId)?.name || scope.itemId}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="flex items-center gap-3 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
                                    <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest flex items-center gap-1.5">
                                        <Globe size={12} /> GLOBAL CONTEXT ENABLED
                                    </span>
                                </div>
                                <UserCircle size={24} className="text-slate-300 cursor-pointer hover:text-slate-900 transition-colors" />
                            </div>
                        </header>
                    )}

                    <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                        <InvestigationView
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
                                updateScope,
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
