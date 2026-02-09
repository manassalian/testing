import React from 'react';
import {
    X,
    User,
    TrendingUp,
    Settings,
    Calendar,
    DollarSign,
    AlertCircle,
    Activity,
    ArrowUpRight
} from 'lucide-react';

interface Stage5CustomerProps {
    customer: any;
    onClose: () => void;
}

const Stage5Customer: React.FC<Stage5CustomerProps> = ({ customer, onClose }) => {
    if (!customer) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Slide-in Panel */}
            <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 ease-out">

                {/* Header */}
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-slate-200">
                            <User size={32} />
                        </div>
                        <div className="space-y-1">
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none">{customer.name}</h2>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest inline-flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Account: {customer.id}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-slate-200" />
                                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">Global Healthcare Tier 1</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-3 hover:bg-white rounded-2xl text-slate-400 hover:text-slate-900 transition-all hover:rotate-90 border border-transparent hover:border-slate-200"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">

                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Budgetary ARR</span>
                            <div className="text-2xl font-black text-slate-900">{customer.revenue}</div>
                            <div className="mt-3 flex items-center gap-2 text-emerald-600 text-[11px] font-bold">
                                <TrendingUp size={14} /> +12.4% vs LTM
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Risk Profile</span>
                            <div className="text-2xl font-black text-slate-900">{customer.riskScore}% Probability</div>
                            <div className="mt-3 flex items-center gap-2 text-amber-500 text-[11px] font-bold">
                                <AlertCircle size={14} /> Drift detected in usage
                            </div>
                        </div>
                    </div>

                    {/* Timeline / Trace */}
                    <div className="space-y-6">
                        <h4 className="text-[12px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                            <Activity size={16} className="text-indigo-700" /> Revenue Trace History
                        </h4>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex gap-6 items-start group">
                                    <div className="flex flex-col items-center gap-2 py-1">
                                        <div className="w-3 h-3 rounded-full border-2 border-indigo-700 bg-white" />
                                        <div className="w-px h-16 bg-slate-100 group-last:hidden" />
                                    </div>
                                    <div className="flex-1 bg-white border border-slate-100 p-5 rounded-2xl hover:border-indigo-100 transition-colors">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[12px] font-black text-slate-900 uppercase tracking-tight">System Expansion {i}</span>
                                            <span className="text-[10px] font-bold text-slate-400 italic">May 202{4 - i}</span>
                                        </div>
                                        <p className="text-[12px] text-slate-500 leading-relaxed">
                                            Successfully deployed Module_{i} across 4 regional sites. Initial health metrics indicate strong adoption.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Footer Actions */}
                <div className="p-8 border-t border-slate-100 bg-slate-50/50 space-y-4">
                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[12px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3">
                        Deploy Retention Playbook <ArrowUpRight size={18} />
                    </button>
                    <button className="w-full py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl text-[12px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                        <Settings size={18} /> Configure Alerts
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Stage5Customer;
