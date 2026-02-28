import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type TabId = 'drilldown' | 'entity' | 'risk' | 'predictive';

interface SystemEngine {
    id: TabId;
    label: string;
    description: React.ReactNode;
    visual: React.ReactNode;
}

const CursorVisual: React.FC<{ top: number | string; left: number | string }> = ({ top, left }) => (
    <motion.div
        className="absolute z-50 pointer-events-none drop-shadow-sm text-slate-800"
        animate={{ top, left }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{ originX: 0, originY: 0 }}
    >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="1">
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86c.14-.14.33-.22.53-.22h6.76c.45 0 .67-.54.35-.85L6.35 2.85c-.23-.23-.85-.06-.85.36Z" />
        </svg>
    </motion.div>
);

const DrilldownAnimation = () => {
    const [step, setStep] = useState(0);
    useEffect(() => {
        const i = setInterval(() => setStep(s => (s + 1) % 8), 1200);
        return () => clearInterval(i);
    }, []);

    const levels = [
        { w: 'w-[40%]', label: 'Division',      dot: 'bg-brand-200', bg: 'bg-brand-50',  border: 'border-brand-100', text: 'text-brand-600' },
        { w: 'w-[50%]', label: 'Business Unit', dot: 'bg-brand-300', bg: 'bg-brand-50',  border: 'border-brand-200', text: 'text-brand-700' },
        { w: 'w-[60%]', label: 'Product',       dot: 'bg-brand-400', bg: 'bg-brand-100', border: 'border-brand-200', text: 'text-brand-700' },
        { w: 'w-[70%]', label: 'Product Item',  dot: 'bg-brand-500', bg: 'bg-brand-100', border: 'border-brand-300', text: 'text-brand-800' },
        { w: 'w-[85%]', label: 'Customer',      dot: 'bg-brand-600', bg: 'bg-brand-200', border: 'border-brand-400', text: 'text-brand-900' },
    ];
    const cPos = [
        { t: 250, l: '80%' }, { t: 45, l: '35%' }, { t: 90, l: '40%' },
        { t: 135, l: '45%' }, { t: 180, l: '50%' }, { t: 225, l: '55%' },
        { t: 260, l: '80%' }, { t: 260, l: '80%' }
    ];

    return (
        <div className="w-full h-full min-h-[300px] flex flex-col items-start justify-start p-8 gap-3 bg-white border border-slate-200/50 rounded-lg relative overflow-hidden">
            {levels.map(({ w, label, dot, bg, border, text }, index) => (
                <AnimatePresence key={index}>
                    {step > index && (
                        <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className={`h-9 ${w} ${bg} border ${border} rounded flex items-center px-4 gap-2 shadow-sm`}
                        >
                            <div className={`h-1.5 w-1.5 rounded-full ${dot} flex-shrink-0`} />
                            <span className={`text-xs font-medium ${text} tracking-wide`}>{label}</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            ))}
            <CursorVisual top={cPos[step].t} left={cPos[step].l} />
        </div>
    );
};

const IntelligenceAnimation = () => {
    const [step, setStep] = useState(0);
    useEffect(() => {
        const i = setInterval(() => setStep(s => (s + 1) % 9), 1500);
        return () => clearInterval(i);
    }, []);

    const cPos = [
        { t: 250, l: '90%' }, { t: 36, l: '15%' }, { t: 60, l: '16%' },
        { t: 160, l: '50%' }, { t: 160, l: '50%' }, { t: 250, l: '90%' },
        { t: 250, l: '90%' }, { t: 250, l: '90%' }, { t: 250, l: '90%' }
    ];

    return (
        <div className="w-full h-full min-h-[300px] flex flex-col bg-slate-50 border border-slate-200/50 relative overflow-hidden p-5">
            <AnimatePresence mode="wait">
                {step < 5 ? (
                    <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="w-full h-full flex flex-col gap-3">
                        <div className="flex gap-2 w-full relative z-20">
                            <div className={`h-7 w-24 border border-slate-200 rounded flex items-center px-2 bg-white ${step === 2 ? 'ring-1 ring-brand-500' : ''}`}>
                                <div className="h-1 w-10 bg-slate-200 rounded-full" />
                                <div className="h-1 w-1.5 bg-slate-300 ml-auto" />
                            </div>
                            <div className="h-7 w-20 border border-slate-200 rounded flex items-center px-2 bg-white">
                                <div className="h-1 w-8 bg-slate-200 rounded-full" />
                            </div>
                            <AnimatePresence>
                                {step === 2 && (
                                    <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute top-8 left-0 w-24 bg-white border border-slate-200 rounded shadow-sm p-1 flex flex-col gap-1">
                                        <div className="h-5 w-full bg-slate-50 rounded flex items-center px-1"><div className="h-1 w-1/2 bg-slate-300 rounded" /></div>
                                        <div className="h-5 w-full bg-white rounded flex items-center px-1"><div className="h-1 w-1/2 bg-slate-200 rounded" /></div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="flex justify-between w-full px-3 border-b border-slate-200 pb-2 mt-1">
                            <div className="h-1 w-8 bg-slate-300 rounded-full" />
                            <div className="flex gap-1 items-center"><div className="h-1 w-12 bg-slate-300 rounded-full" /><div className="h-1 w-1 bg-slate-400" /></div>
                            <div className="h-1 w-10 bg-slate-300 rounded-full" />
                            <div className="h-1 w-8 bg-slate-300 rounded-full" />
                        </div>
                        <div className="flex flex-col gap-1.5 relative z-10">
                            {[1, 2, 3, 4].map(r => (
                                <motion.div key={r} className={`flex justify-between w-full px-3 py-2.5 bg-white border border-slate-100 rounded ${r === 3 && step >= 3 ? 'bg-slate-100' : ''}`} animate={step === 3 ? { opacity: [0.5, 1] } : {}} transition={{ duration: 0.3 }}>
                                    <div className="h-1.5 w-8 bg-slate-200 rounded-full" />
                                    <div className="h-1.5 w-16 bg-slate-200 rounded-full" />
                                    <div className="h-1.5 w-12 bg-slate-200 rounded-full" />
                                    <div className="h-1.5 w-6 bg-slate-200 rounded-full" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="w-full h-full flex flex-col gap-4">
                        <div className="flex gap-3 items-center border-b border-slate-200 pb-3">
                            <div className="w-10 h-10 rounded bg-slate-200" />
                            <div className="flex flex-col gap-2">
                                <div className="h-2 w-24 bg-slate-800 rounded-full" />
                                <div className="h-1.5 w-16 bg-slate-300 rounded-full" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-24 bg-white border border-slate-200 rounded p-3 flex flex-col gap-3">
                                <div className="h-1.5 w-16 bg-slate-200 rounded-full" />
                                <div className="h-full w-full flex items-end gap-2 px-1 pb-1">
                                    <div className="w-full h-[40%] bg-slate-100 rounded-t" />
                                    <div className="w-full h-[60%] bg-slate-200 rounded-t" />
                                    <div className="w-full h-[90%] bg-brand-200 rounded-t" />
                                </div>
                            </div>
                            <div className="h-24 bg-white border border-slate-200 rounded p-3 flex flex-col gap-3 items-center justify-center">
                                <div className="w-12 h-12 rounded-full border-[4px] border-brand-500 border-r-slate-100" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <CursorVisual top={cPos[step].t} left={cPos[step].l} />
        </div>
    );
};

const RiskAnimation = () => {
    const [step, setStep] = useState(0);
    useEffect(() => {
        const i = setInterval(() => setStep(s => (s + 1) % 6), 1500);
        return () => clearInterval(i);
    }, []);

    const cPos = [
        { t: 250, l: '90%' }, { t: 205, l: '35%' }, { t: 205, l: '75%' },
        { t: 250, l: '90%' }, { t: 250, l: '90%' }, { t: 250, l: '90%' }
    ];

    return (
        <div className="w-full h-full min-h-[300px] flex flex-col p-6 bg-slate-50 border border-slate-200/50 relative overflow-hidden gap-8">
            <div className="grid grid-cols-4 gap-4 h-32">
                {[
                    { c: 'bg-rose-500' }, { c: 'bg-amber-500' }, { c: 'bg-emerald-500' }, { c: 'bg-slate-700' }
                ].map((b, i) => (
                    <div key={i} className="flex flex-col items-center justify-end gap-3 bg-white border border-slate-200 rounded p-2">
                        <motion.div className={`w-full ${b.c} rounded-sm opacity-90`} animate={{ height: step >= 2 ? (i === 0 ? '70%' : i === 1 ? '45%' : i === 2 ? '10%' : '80%') : (i === 0 ? '45%' : i === 1 ? '60%' : i === 2 ? '25%' : '40%') }} transition={{ duration: 0.35, ease: 'easeInOut' }} style={{ minHeight: '10%' }} />
                        <div className="h-1 w-6 bg-slate-200 rounded" />
                    </div>
                ))}
            </div>

            <div className="w-full bg-white border border-slate-200 rounded p-5 flex flex-col gap-4 mt-auto relative">
                <div className="flex justify-between">
                    <div className="h-1.5 w-20 bg-slate-300 rounded" />
                    <div className="h-1.5 w-8 bg-slate-200 rounded" />
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full relative">
                    <motion.div className="absolute h-full bg-slate-700 rounded-full" animate={{ width: step >= 2 ? '75%' : '35%' }} transition={{ duration: 0.35, ease: 'easeInOut' }} />
                    <motion.div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-700 rounded-full" animate={{ left: step >= 2 ? '75%' : '35%', x: '-50%' }} transition={{ duration: 0.35, ease: 'easeInOut' }} />
                </div>
            </div>

            <CursorVisual top={cPos[step].t} left={cPos[step].l} />
        </div>
    );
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
        visual: <DrilldownAnimation />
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
        visual: <IntelligenceAnimation />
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
        visual: <RiskAnimation />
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
                    <h3 className="text-2xl md:text-3xl font-bold text-brand-900 tracking-tight whitespace-nowrap">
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
