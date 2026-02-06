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
    Map as MapIcon,
    ArrowRight,
    TrendingUp,
    Target,
    User,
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
import Stage0 from './Stage0';
import KPISection from './KPISection';
import PortfolioBeeswarm from './PortfolioBeeswarm';
import GeoRiskHeatmap from './GeoRiskHeatmap';
import MosaicGrid from './MosaicGrid';
import TenureHistogram from './TenureHistogram';
import ItemRiskConsole from './ItemRiskConsole';
import CustomerInspector from './CustomerInspector';
import { ModuleAdoptionFunnel, ModuleCrossSellMatrix } from './ModuleInsights';
import { ItemPerformanceLeaderboard, ItemChurnRiskDashboard, enrichItemData } from './ItemInsights';

// --- Types ---
type ScopeState = {
    buId: string | null;
    productId: string | null;
    subProductId: string | null;
    itemId: string | null;
    customerId: string | null;
};

// --- Mock Hierarchy Data (Populated with Real Mappings) ---
const HIERARCHY_DATA = [
    {
        id: 'bu-construction',
        name: 'EG Construction',
        products: [
            { id: 'eg-construction-site', name: 'EG Construction Site' }
        ]
    },
    {
        id: 'bu-energy',
        name: 'EG Energy Management Systems',
        products: [
            { id: 'eg-mestro', name: 'EG Mestro' },
            { id: 'eg-optima', name: 'EG Optima' },
            { id: 'enerkey', name: 'EnerKey' },
            { id: 'enerkey-invoicing', name: 'EnerKey Invoicing Services' },
            { id: 'omega', name: 'Omega' },
            { id: 'optima-v2', name: 'Optima' },
            { id: 'energy-other', name: 'Other' },
            { id: 'energy-unknown', name: 'Unknown' }
        ]
    },
    {
        id: 'bu-healthcare',
        name: 'EG Healthcare',
        products: [
            { id: 'checkware', name: 'CheckWare' },
            { id: 'cliniccare-web', name: 'ClinicCare Web' },
            { id: 'cliniccare-win', name: 'ClinicCare Windows' },
            { id: 'eg-clinea', name: 'EG Clinea' },
            { id: 'eg-dental', name: 'EG Dental' },
            { id: 'eg-dental-legacy', name: 'EG Dental - Legacy' },
            { id: 'eg-health-special', name: 'EG Healthcare specialløsninger' },
            { id: 'eg-laegevagt', name: 'EG Lægevagt' },
            { id: 'eg-winplc', name: 'EG WinPLC' },
            { id: 'global-items', name: 'Global Items' },
            { id: 'hano', name: 'Hano' },
            { id: 'hardware', name: 'Hardware' },
            { id: 'infodoc', name: 'Infodoc' },
            { id: 'infodoc-onprem', name: 'Infodoc OnPrem' },
            { id: 'microsoft', name: 'Microsoft' },
            { id: 'health-other', name: 'Other' },
            { id: 'ps360', name: 'PS360' },
            { id: 'systemx', name: 'SystemX' },
            { id: 'health-unknown', name: 'Unknown' }
        ]
    },
    {
        id: 'bu-fm',
        name: 'Facility Management',
        products: [
            { id: 'eg-fore', name: 'EG Fore' },
            { id: 'eg-optimaze', name: 'EG Optimaze' },
            { id: 'eg-servicebook', name: 'EG ServiceBook' },
            { id: 'eg-worksense', name: 'EG Worksense' },
            { id: 'facilit-fdvu', name: 'Facilit FDVU' },
            { id: 'lydia', name: 'LYDIA' },
            { id: 'mainmanager', name: 'MainManager' },
            { id: 'fm-other', name: 'Other' },
            { id: 'uni-eiendom', name: 'Uni Eiendom' },
            { id: 'fm-unknown', name: 'Unknown' }
        ]
    }
];

// --- Visual Skeletons ---

const MicroBar = ({ val, color = "bg-indigo-700" }: { val: number, color?: string }) => (
    <div className="flex-1 h-1 bg-slate-50 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-700 opacity-60`} style={{ width: `${Math.min(100, val)}%` }} />
    </div>
);

// --- Individual Components ---

const Selector = ({ label, value, options, onChange, disabled }: any) => (
    <div className={`space-y-1.5 ${disabled ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{label}</label>
        <div className="relative group">
            <select
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-9 bg-white border border-slate-200 rounded px-3 text-[11px] font-bold text-slate-900 appearance-none focus:outline-none focus:border-indigo-200 transition-colors cursor-pointer"
            >
                <option value="">Select {label}...</option>
                {options.map((opt: any) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
    </div>
);

// --- Portfolio Visual Elements ---

const PortfolioLeadCard = ({ product, onClick }: any) => (
    <button
        onClick={product.onClick || onClick}
        className="w-full text-left bg-white border border-slate-100 rounded-xl p-5 hover:border-indigo-200 hover:shadow-xl transition-all group flex flex-col gap-4 relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-20 opacity-5 group-hover:opacity-10 transition-opacity translate-x-12 -translate-y-4 group-hover:translate-x-8">
            <Activity size={80} className="text-indigo-700" />
        </div>

        <div className="flex justify-between items-start relative z-10">
            <div className="flex flex-col">
                <span className="text-[13px] font-black text-slate-900 uppercase tracking-tighter leading-tight mb-1 group-hover:text-indigo-700 transition-colors line-clamp-1">{product.name}</span>
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-1.5 py-0.5 bg-slate-50 rounded border border-slate-100">PROD-ID-{product.id.slice(0, 4)}</span>
                    {product.isNew && <span className="text-[8px] font-black bg-indigo-50 text-indigo-700 px-1.5 rounded-sm uppercase border border-indigo-100">New</span>}
                </div>
            </div>
            <div className="flex flex-col items-end shrink-0">
                <span className="text-[15px] font-black text-slate-900 leading-none">{product.revenue}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Budgetary ARR</span>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase">
                    <span className="text-slate-400">Churn Risk</span>
                    <span className={product.trend === 'risk' ? 'text-rose-700' : 'text-emerald-700'}>{product.churn}</span>
                </div>
                <MicroBar val={parseFloat(product.churn) * 10} color={product.trend === 'risk' ? 'bg-rose-700' : 'bg-emerald-700'} />
            </div>
            <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase">
                    <span className="text-slate-400">Sector Share</span>
                    <span className="text-slate-900">{product.share}%</span>
                </div>
                <MicroBar val={product.share} color="bg-indigo-700" />
            </div>
        </div>
    </button>
);

const PerformanceRegistry = ({ products, onSelect }: { products: any[], onSelect: (id: string) => void }) => (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm shadow-slate-100 flex-1 flex flex-col min-h-0">
        <div className="overflow-y-auto flex-1">
            <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 z-20">
                    <tr>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product / Service Identifier</th>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Revenue Focus</th>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Leak Intensity</th>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Trace</th>
                        <th className="px-6 py-3 w-12"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                        <tr
                            key={p.id}
                            onClick={() => onSelect(p.id)}
                            className="hover:bg-slate-50 transition-colors cursor-pointer group"
                        >
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-[12px] font-bold text-slate-900 leading-tight group-hover:text-indigo-700 transition-colors">{p.name}</span>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">ID: {p.id.toUpperCase()}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <span className="text-[12px] font-black text-slate-900">{p.revenue}</span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${p.trend === 'risk' ? 'bg-rose-700' : 'bg-emerald-700'}`} />
                                    <span className={`text-[11px] font-black ${p.trend === 'risk' ? 'text-rose-700' : 'text-emerald-700'}`}>{p.churn}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="w-32">
                                    <MicroBar val={p.share} color={p.trend === 'risk' ? 'bg-rose-700' : 'bg-indigo-700'} />
                                </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                                <ChevronRight size={14} className="text-slate-200 group-hover:text-indigo-400 transition-all group-hover:translate-x-1" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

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

    const goBack = () => {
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
                    width: '125vw',
                    height: '125vh',
                    transform: 'scale(0.8)'
                }}
            >

                {/* Level 3 Customer Inspector Overlay */}
                <CustomerInspector customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />

                {/* Sidebar / Control Plane */}
                <aside className="w-72 h-full bg-white border-r border-slate-200 flex flex-col shrink-0 z-50">
                    <div className="p-6 border-b border-slate-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-slate-200 group">
                            <Zap size={24} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[13px] font-black uppercase tracking-tighter leading-none mb-1">Diagnostic Hub</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Stage 1. Adaptive</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                        <div className="space-y-6">
                            <Selector label="Business Unit" value={scope.buId} options={HIERARCHY_DATA} onChange={(v: any) => updateScope('buId', v)} />
                            <Selector label="Product" value={scope.productId} options={productsInBU} onChange={(v: any) => updateScope('productId', v)} disabled={!scope.buId} />
                            <Selector label="Sub-Product" value={scope.subProductId} options={subItems} onChange={(v: any) => updateScope('subProductId', v)} disabled={!scope.productId} />
                            <Selector label="System Item" value={scope.itemId} options={productItems} onChange={(v: any) => updateScope('itemId', v)} disabled={!scope.subProductId} />
                        </div>

                        <div className={`space-y-8 transition-opacity duration-300 ${!scope.buId ? 'opacity-30 grayscale pointer-events-none' : ''}`}>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Diagnostic Range</label>
                                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-50 rounded-lg border border-slate-100">
                                    {['3m', '6m', '1y', 'all'].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTimeWindow(t)}
                                            className={`py-1.5 text-[9px] font-black uppercase rounded-md transition-all ${timeWindow === t ? 'bg-white shadow-sm border border-slate-100 text-slate-900' : 'text-slate-400'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t border-slate-100 bg-slate-50/50">
                        <div className="flex items-center gap-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            <Target size={14} className="text-indigo-700" />
                            Depth Sensor
                        </div>
                        <div className="text-[13px] font-black uppercase tracking-tighter text-slate-900 border-l-4 border-slate-900 pl-4 py-1">
                            {scope.itemId ? `L3: ${scope.itemId}` : scope.productId ? `L2: ${scope.productId.slice(0, 12)}...` : scope.buId ? 'L1: Portfolio Stage' : 'L0: Offline'}
                        </div>
                    </div>
                </aside>

                {/* Main Canvas */}
                <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">

                    {!scope.buId && (
                        <Stage0 onBUSelect={(buId) => updateScope('buId', buId)} />
                    )}

                    {scope.buId && (
                        <div className="flex-1 flex flex-col overflow-hidden animate-in slide-in-from-right duration-500">

                            {/* Context Header */}
                            <header className="h-16 bg-white border-b border-slate-200 flex items-center px-10 justify-between shrink-0 sticky top-0 z-40">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={goBack}
                                        className="p-2 mr-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-200"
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

                            {/* Scrollable Investigation Stage */}
                            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                                <div className="max-w-[1600px] mx-auto space-y-6 pt-2 pb-0">

                                    {/* Stage 1: Adaptive Portfolio View */}
                                    {!scope.productId && (
                                        <div className="grid grid-cols-12 gap-10">
                                            <div className="col-span-12">
                                                <KPISection scope="BU" title="Business Unit Performance" />
                                            </div>
                                            <div className="col-span-12 lg:col-span-9 flex flex-col gap-10">
                                                <div className="h-[380px] w-full bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm">
                                                    <div className="flex items-center justify-between mb-6">
                                                        <div className="flex items-center gap-4">
                                                            <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-widest">Portfolio Density Cloud</h3>
                                                            <div className="h-4 w-px bg-slate-200" />
                                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Product Performance Distribution</p>
                                                        </div>
                                                    </div>
                                                    <PortfolioBeeswarm products={productsInBU} onProductClick={(id) => updateScope('productId', id)} timeWindow={timeWindow} />
                                                </div>
                                                <div className="flex flex-col gap-6">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-4">
                                                            <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest leading-none">Product Portfolio Stage</h3>
                                                            <div className="h-4 w-px bg-slate-200" />
                                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white border border-slate-100 px-3 py-1 rounded-full">
                                                                {productsInBU.length} IDENTIFIED TARGETS
                                                            </span>
                                                        </div>
                                                        <div className="relative group">
                                                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-700 transition-colors" />
                                                            <input type="text" placeholder="FILTER PRODUCT LIST..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-64 bg-white border border-slate-200 rounded-lg pl-10 pr-4 text-[11px] font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50/50 transition-all shadow-sm" />
                                                        </div>
                                                    </div>
                                                    {adaptiveViewType === 'visual' ? (
                                                        <div className="grid grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-500">
                                                            {productsInBU.map((p: any) => (
                                                                <PortfolioLeadCard key={p.id} product={p} onClick={() => updateScope('productId', p.id)} />
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <div className="h-[600px] flex animate-in fade-in slide-in-from-bottom-4 duration-500">
                                                            <PerformanceRegistry products={productsInBU} onSelect={(id) => updateScope('productId', id)} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-span-12 lg:col-span-3 flex flex-col gap-10">
                                                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                                                    <div className="flex justify-between items-center mb-6"><h4 className="text-[12px] font-black text-slate-900 uppercase tracking-widest leading-none">Geo Performance Matrix</h4><Globe size={14} className="text-slate-300" /></div>
                                                    <GeoRiskHeatmap products={productsInBU} />
                                                </div>
                                                <div className="bg-white rounded-[2.5rem] p-8 text-slate-900 border border-slate-200 shadow-sm flex flex-col min-h-[400px]">
                                                    <div className="flex justify-between items-center mb-10"><div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100"><AlertCircle size={20} className="text-indigo-700" /></div><div className="flex flex-col items-end"><span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">Risk Signal</span><span className="text-xl font-black text-slate-900">LIVE FEED</span></div></div>
                                                    <div className="flex-1 space-y-4">
                                                        {[1, 2, 3].map(i => (
                                                            <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl hover:bg-white transition-colors cursor-pointer group hover:border-indigo-100 hover:shadow-sm">
                                                                <div className="flex justify-between items-start mb-2"><span className="text-[9px] font-bold text-indigo-700 uppercase tracking-widest">DRM.SCAN_{i}</span><ArrowUpRight size={14} className="text-slate-300 group-hover:text-indigo-700 transition-colors" /></div>
                                                                <p className="text-[11px] font-medium text-slate-500 leading-relaxed mb-3 group-hover:text-slate-900">Abnormal volatility detected in <span className="text-indigo-700 font-bold">Region_{i}</span>. Revenue at risk exceeding 15% threshold.</p>
                                                                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-indigo-400 w-2/3 opacity-40 animate-pulse" /></div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <button className="mt-8 w-full py-4 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all active:scale-95">Deploy Remediation</button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Stage 2: Product Deep Dive (Show Modules) */}
                                    {scope.productId && !scope.subProductId && (
                                        <div className="space-y-8 animate-in slide-in-from-bottom duration-700">
                                            <KPISection scope="Product" title={`Product Performance: ${productsInBU.find(p => p.id === scope.productId)?.name}`} />
                                            <div className="grid grid-cols-12 gap-8">
                                                <div className="col-span-12 lg:col-span-8 space-y-8">
                                                    <div className="space-y-6">
                                                        <div className="flex justify-between items-center">
                                                            <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">Module Composition</h3>
                                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue vs. Risk Density</p>
                                                        </div>
                                                        <div className="h-[500px] w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                                                            <MosaicGrid items={subItems} onSelect={(id) => updateScope('subProductId', id)} />
                                                        </div>
                                                    </div>
                                                    <ModuleCrossSellMatrix subItems={subItems} />
                                                </div>
                                                <div className="col-span-12 lg:col-span-4 space-y-8">
                                                    <ModuleAdoptionFunnel subItems={subItems} />
                                                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                                                        <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-6">Tenure Distribution</h4>
                                                        <TenureHistogram />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Stage 3: Sub-Product Level (Show Items) */}
                                    {scope.subProductId && !scope.itemId && (
                                        <div className="space-y-8 animate-in slide-in-from-bottom duration-700">
                                            <KPISection scope="Product" title={`Module Audit: ${subItems.find(i => i.id === scope.subProductId)?.name}`} />
                                            <div className="grid grid-cols-12 gap-8">
                                                <div className="col-span-12 lg:col-span-8 space-y-8">
                                                    <div className="space-y-6">
                                                        <div className="flex justify-between items-center">
                                                            <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">Item-Level Distribution</h3>
                                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Item to Investigate</p>
                                                        </div>
                                                        <div className="h-[500px] w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                                                            <MosaicGrid items={productItems} onSelect={(id) => updateScope('itemId', id)} />
                                                        </div>
                                                    </div>
                                                    <ItemChurnRiskDashboard items={enrichedItemMetrics} onItemSelect={(id) => updateScope('itemId', id)} />
                                                </div>
                                                <div className="col-span-12 lg:col-span-4 space-y-8">
                                                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                                                        <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-6">Tenure Distribution</h4>
                                                        <TenureHistogram />
                                                    </div>
                                                    <ItemPerformanceLeaderboard items={enrichedItemMetrics} onItemSelect={(id) => updateScope('itemId', id)} />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Stage 4: Item Level Drill Down */}
                                    {scope.itemId && (
                                        <div className="space-y-8 animate-in zoom-in duration-700">
                                            <div className="bg-white rounded-3xl p-8 border border-slate-200">
                                                <header className="flex justify-between items-center mb-8 border-b border-slate-100 pb-6">
                                                    <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">Granular Customer Matrix</h3>
                                                    <div className="flex gap-4">
                                                        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-[10px] font-black uppercase text-slate-600 hover:bg-slate-50">
                                                            <Filter size={14} /> Filter
                                                        </button>
                                                    </div>
                                                </header>
                                                <div className="h-[800px] w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                                                    <ItemRiskConsole itemId={scope.itemId} onCustomerSelect={setSelectedCustomer} />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
