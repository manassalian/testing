import React, { useState } from 'react';

type TabId = 'drilldown' | 'entity' | 'risk' | 'predictive';

interface SystemEngine {
    id: TabId;
    label: string;
    description: React.ReactNode;
    visual: React.ReactNode;
}

const ENGINES: SystemEngine[] = [
    {
        id: 'drilldown',
        label: 'Structural Drilldown',
        description: (
            <div className="flex flex-col gap-6 text-slate-600">
                <p className="leading-relaxed">
                    Analyze performance across a structured hierarchy — Overall, Division, Business Unit, Product, Product Item, and Customer.
                </p>
                <p className="leading-relaxed">
                    Seamlessly move from consolidated revenue and churn metrics to individual customer details. Identify performance gaps, revenue decline, and service impact at every level of the organization.
                </p>
            </div>
        ),
        visual: (
            <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-100/50 border border-slate-200/50 p-8">
                <svg width="100%" height="100%" viewBox="0 0 400 300" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Structure/Breadcrumb Lines */}
                    <path d="M40 50 L40 250" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />

                    {/* Level 1: Division */}
                    <rect x="25" y="40" width="30" height="20" rx="2" className="fill-brand-900" />
                    <rect x="70" y="30" width="280" height="40" rx="0" className="fill-white stroke-slate-200" />
                    <line x1="90" y1="50" x2="160" y2="50" stroke="#94a3b8" strokeWidth="4" />

                    {/* Level 2: BU */}
                    <rect x="25" y="100" width="30" height="20" rx="2" className="fill-slate-500" />
                    <line x1="40" y1="110" x2="70" y2="110" stroke="#cbd5e1" strokeWidth="2" />
                    <rect x="70" y="90" width="250" height="40" rx="0" className="fill-white stroke-slate-200" />
                    <line x1="90" y1="110" x2="150" y2="110" stroke="#cbd5e1" strokeWidth="4" />

                    {/* Level 3: Product */}
                    <rect x="25" y="160" width="30" height="20" rx="2" className="fill-slate-400" />
                    <line x1="40" y1="170" x2="70" y2="170" stroke="#cbd5e1" strokeWidth="2" />
                    <rect x="70" y="150" width="220" height="40" rx="0" className="fill-white stroke-slate-200" />
                    <line x1="90" y1="170" x2="140" y2="170" stroke="#cbd5e1" strokeWidth="4" />

                    {/* Level 4: Customer */}
                    <rect x="25" y="220" width="30" height="20" rx="2" className="fill-brand-700" />
                    <line x1="40" y1="230" x2="70" y2="230" stroke="#cbd5e1" strokeWidth="2" />
                    <rect x="70" y="210" width="190" height="40" rx="0" className="fill-white stroke-brand-200 shadow-sm" />
                    <line x1="90" y1="230" x2="130" y2="230" stroke="#0077b6" strokeWidth="4" />
                </svg>
            </div>
        )
    },
    {
        id: 'entity',
        label: 'Customer Intelligence',
        description: (
            <div className="flex flex-col gap-6 text-slate-600">
                <p className="leading-relaxed">
                    Gain a unified view of each customer’s revenue, service activity, and churn risk.
                </p>
                <p className="leading-relaxed">
                    Track revenue trends, case volumes, resolution status, and churn probability in one place. Prioritize accounts based on financial impact and risk exposure.
                </p>
            </div>
        ),
        visual: (
            <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-100/50 border border-slate-200/50 p-8">
                <svg width="100%" height="100%" viewBox="0 0 400 300" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Search Bar Representation */}
                    <rect x="100" y="20" width="200" height="32" rx="4" className="fill-white stroke-slate-300 stroke-2" />
                    <circle cx="120" cy="36" r="5" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="124" y1="40" x2="132" y2="48" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <rect x="145" y="32" width="60" height="6" rx="2" className="fill-slate-200" />

                    {/* Connections */}
                    <path d="M200 160 L100 90" stroke="#94a3b8" strokeWidth="1.5" />
                    <path d="M200 160 L300 90" stroke="#94a3b8" strokeWidth="1.5" />
                    <path d="M200 160 L100 230" stroke="#94a3b8" strokeWidth="1.5" />
                    <path d="M200 160 L300 230" stroke="#94a3b8" strokeWidth="1.5" />

                    {/* Product Nodes */}
                    <circle cx="100" cy="90" r="16" className="fill-white stroke-slate-300 stroke-2" />
                    <circle cx="300" cy="90" r="16" className="fill-white stroke-slate-300 stroke-2" />
                    <circle cx="100" cy="230" r="16" className="fill-white stroke-slate-300 stroke-2" />
                    <circle cx="300" cy="230" r="16" className="fill-white stroke-slate-300 stroke-2" />

                    {/* Central Customer Node */}
                    <circle cx="200" cy="160" r="32" className="fill-white stroke-brand-900 stroke-2" />
                    <circle cx="200" cy="160" r="12" className="fill-brand-900" />

                    {/* Signal Particles (Static representation) */}
                    <circle cx="150" cy="125" r="3" className="fill-slate-500" />
                    <circle cx="250" cy="125" r="3" className="fill-slate-500" />
                    <circle cx="150" cy="195" r="3" className="fill-slate-500" />
                    <circle cx="250" cy="195" r="3" className="fill-slate-500" />
                </svg>
            </div>
        )
    },
    {
        id: 'risk',
        label: 'Risk Segmentation',
        description: (
            <div className="flex flex-col gap-6 text-slate-600">
                <p className="leading-relaxed">
                    Segment customers into defined risk buckets based on churn probability.
                </p>
                <p className="leading-relaxed">
                    Understand revenue at risk, distribution across geographies and products, and service load within each risk tier. Focus retention efforts where impact is highest.
                </p>
            </div>
        ),
        visual: (
            <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-100/50 border border-slate-200/50 p-8">
                <svg width="100%" height="100%" viewBox="0 0 400 300" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* High Risk Tier */}
                    <rect x="40" y="40" width="320" height="65" className="fill-brand-50/50 stroke-brand-200" />
                    <line x1="40" y1="40" x2="40" y2="105" className="stroke-brand-700" strokeWidth="4" />
                    <rect x="65" y="65" width="80" height="15" className="fill-brand-700/60" />
                    <rect x="155" y="65" width="60" height="15" className="fill-brand-700/60" />
                    <rect x="225" y="65" width="40" height="15" className="fill-brand-700/60" />

                    {/* Moderate Risk Tier */}
                    <rect x="40" y="115" width="320" height="65" className="fill-slate-50 stroke-slate-200" />
                    <line x1="40" y1="115" x2="40" y2="180" className="stroke-slate-500" strokeWidth="4" />
                    <rect x="65" y="140" width="120" height="15" className="fill-slate-400" />
                    <rect x="195" y="140" width="90" height="15" className="fill-slate-400" />

                    {/* Low Risk Tier */}
                    <rect x="40" y="190" width="320" height="65" className="fill-white stroke-slate-200" />
                    <line x1="40" y1="190" x2="40" y2="255" className="stroke-slate-300" strokeWidth="4" />
                    <rect x="65" y="215" width="180" height="15" className="fill-slate-200" />
                    <rect x="255" y="215" width="70" height="15" className="fill-slate-200" />
                </svg>
            </div>
        )
    },
    {
        id: 'predictive',
        label: 'Predictive Risk Modeling',
        description: (
            <div className="flex flex-col gap-6 text-slate-600 relative">
                <p className="leading-relaxed">
                    Leverage data-driven churn probability scoring built on revenue trends and service behavior.
                </p>
                <p className="leading-relaxed">
                    Monitor monthly churn trends, track risk movement over time, and quantify revenue at risk — enabling proactive retention strategies.
                </p>
            </div>
        ),
        visual: (
            <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-100/50 border border-slate-200/50 p-8 relative">

                {/* IN DEVELOPMENT SYSTEM LABEL */}
                <div className="absolute top-4 right-4 border border-slate-300 bg-white px-2 py-1 text-[9px] font-bold tracking-widest uppercase text-slate-500">
                    In Development
                </div>

                <svg width="100%" height="100%" viewBox="0 0 400 300" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Layer 1: Historical Signals */}
                    <rect x="20" y="80" width="80" height="30" className="fill-white stroke-slate-300 stroke-2" />
                    <rect x="20" y="130" width="80" height="30" className="fill-white stroke-slate-300 stroke-2" />
                    <rect x="20" y="180" width="80" height="30" className="fill-white stroke-slate-300 stroke-2" />

                    {/* Flow Lines into Model */}
                    <path d="M100 95 C140 95, 140 145, 180 145" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M100 145 L180 145" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M100 195 C140 195, 140 145, 180 145" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />

                    {/* Layer 2: Modeling Layer */}
                    <rect x="180" y="90" width="60" height="110" rx="30" className="fill-white stroke-brand-900 stroke-2" />

                    {/* Flow Line out of Model */}
                    <path d="M240 145 L300 145" stroke="#94a3b8" strokeWidth="1.5" />

                    {/* Layer 3: Risk Categorization */}
                    <rect x="300" y="105" width="80" height="80" className="fill-brand-900" />
                    <rect x="315" y="120" width="50" height="6" className="fill-slate-600" />
                    <rect x="315" y="138" width="50" height="6" className="fill-slate-600" />
                    <rect x="315" y="156" width="30" height="6" className="fill-brand-500" />
                </svg>
            </div>
        )
    }
];

export const CoreCapabilitiesPlane: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabId>('drilldown');

    const activeEngine = ENGINES.find(e => e.id === activeTab) || ENGINES[0];

    return (
        <div className="w-full relative z-10 bg-slate-50/80 border-y border-slate-200/50 pt-16 pb-8">

            <div className="w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-12">

                {/* Header */}
                <div id="system-capabilities" className="w-full border-b border-slate-200 pb-3 flex flex-col gap-5 scroll-mt-[120px]">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-brand-900 tracking-tight whitespace-nowrap">
                        Core System Capabilities
                    </h3>

                    {/* Tab Navigation */}
                    <nav className="flex items-center gap-4 md:gap-8 w-full">
                        {ENGINES.map((engine) => {
                            const isActive = engine.id === activeTab;
                            return (
                                <button
                                    key={engine.id}
                                    onClick={() => setActiveTab(engine.id)}
                                    className={`relative pb-2 px-1 text-sm md:text-base font-semibold transition-colors whitespace-nowrap focus:outline-none ${isActive ? 'text-brand-900' : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    {engine.label}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-900" />
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* Left: Text Description */}
                    <div className="flex flex-col animate-in fade-in slide-in-from-left-4 duration-700 fill-mode-both" key={`desc-${activeTab}`}>
                        {activeEngine.description}
                    </div>

                    {/* Right: Visual Artifact */}
                    <div className="w-full h-full animate-in fade-in slide-in-from-right-4 duration-700 fill-mode-both" key={`viz-${activeTab}`}>
                        {activeEngine.visual}
                    </div>

                </div>

            </div>
        </div>
    );
};
