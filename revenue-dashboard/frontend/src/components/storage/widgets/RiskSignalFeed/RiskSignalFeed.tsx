import React from 'react';
import { AlertCircle, ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/classnames';

const RiskSignalFeed: React.FC = () => (
    <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-8 text-slate-900 border border-slate-200 shadow-sm flex flex-col min-h-[400px]">
        <div className="flex justify-between items-center mb-10">
            <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center border border-rose-100 shadow-sm shadow-rose-50">
                <AlertCircle size={20} className="text-rose-600" />
            </div>
            <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest leading-none mb-1">Risk Signal</span>
                <span className="text-xl font-black text-slate-800 tracking-tighter">LIVE FEED</span>
            </div>
        </div>
        <div className="flex-1 space-y-4">
            {[1, 2, 3].map(i => (
                <div key={i} className={cn('p-4 rounded-2xl transition-all cursor-pointer group border', i === 1 ? 'bg-rose-50/50 border-rose-100' : 'bg-slate-50/50 border-slate-100 hover:bg-white hover:border-indigo-100')}>
                    <div className="flex justify-between items-start mb-2">
                        <span className={cn('text-[9px] font-bold uppercase tracking-widest', i === 1 ? 'text-rose-600' : 'text-slate-400 group-hover:text-indigo-600')}>DRM.SCAN_{i}</span>
                        <ArrowUpRight size={14} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 leading-relaxed mb-3 group-hover:text-slate-800">
                        {i === 1 ? 'Abnormal volatility detected in Region_A. Revenue at risk exceeding 15% threshold.' : 'Steady growth pattern observed in Sector_B. No immediate intervention required.'}
                    </p>
                    <div className="h-1 w-full bg-slate-200/50 rounded-full overflow-hidden">
                        <div className={cn('h-full w-2/3 opacity-40 animate-pulse', i === 1 ? 'bg-rose-500' : 'bg-indigo-400')} />
                    </div>
                </div>
            ))}
        </div>
        <button className="mt-8 w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-100">
            Deploy Remediation
        </button>
    </div>
);

export default RiskSignalFeed;
