import React from 'react';
import { cn } from '@/utils/classnames';

const TenureHistogram: React.FC = () => {
    // Mock Data
    const buckets = [
        { label: '0-3m', count: 120, risk: 75, labelFull: 'Early Stage' },
        { label: '3-12m', count: 340, risk: 25, labelFull: 'Growth' },
        { label: '12m+', count: 850, risk: 10, labelFull: 'Loyal Base' }
    ];

    const maxCount = Math.max(...buckets.map(b => b.count));

    return (
        <div className="w-full flex flex-col h-full">
            <div className="flex justify-between items-end mb-4">
                <h4 className="text-[12px] font-black text-slate-900 uppercase tracking-widest">Customer Tenure Distribution</h4>
                <div className="flex gap-2 text-[9px] font-bold uppercase text-slate-400">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-rose-500 rounded-sm" /> High Risk</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-indigo-500 rounded-sm" /> Stable</span>
                </div>
            </div>

            <div className="flex-1 flex items-end gap-4">
                {buckets.map((b) => {
                    const heightPct = (b.count / maxCount) * 100;
                    const isRisky = b.label === '0-3m' && b.risk > 50; // Special Visual Rule for Early Stage

                    return (
                        <div key={b.label} className="flex-1 flex flex-col justify-end h-full group cursor-pointer">
                            <div className="relative w-full transition-all duration-500 hover:opacity-90 flex flex-col justify-end rounded-t-lg overflow-hidden" style={{ height: `${heightPct}%` }}>
                                <div className={cn('absolute inset-0', isRisky ? 'bg-rose-500' : 'bg-indigo-500')} />

                                {/* Inner texture/gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                                <div className="relative z-10 p-2 text-center text-white">
                                    <span className="block text-lg font-black tracking-tighter">{b.count}</span>
                                </div>
                            </div>

                            {/* X-Axis Label */}
                            <div className="mt-2 text-center">
                                <span className={cn('block text-[11px] font-black uppercase', isRisky ? 'text-rose-600' : 'text-slate-600')}>{b.label}</span>
                                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-tight">{b.labelFull}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TenureHistogram;
