import React from 'react';
import { User, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/classnames';

interface CustomerRegistryProps {
    customers: any[];
    onSelect: (customer: any) => void;
}

const CustomerRegistry: React.FC<CustomerRegistryProps> = ({ customers, onSelect }) => (
    <div className="flex-1 bg-white/70 backdrop-blur-md border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm flex flex-col">
        <div className="overflow-y-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-slate-50/80 backdrop-blur-md border-b border-slate-200 z-10">
                    <tr>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer Identity</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Budget ARR</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Risk Score</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Status</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Activity</th>
                        <th className="px-8 py-5 w-12"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {customers.map((c) => (
                        <tr
                            key={c.id}
                            onClick={() => onSelect(c)}
                            className="hover:bg-indigo-50/30 cursor-pointer group transition-colors"
                        >
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-slate-100/50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-all">
                                        <User size={20} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[13px] font-black text-slate-800 group-hover:text-indigo-700 transition-colors">{c.name}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">{c.id}</span>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-6 text-right font-black text-slate-800 text-[13px]">
                                {c.revenue}
                            </td>
                            <td className="px-8 py-6">
                                <div className="flex items-center justify-center gap-3">
                                    <div className="flex-1 max-w-[80px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={cn(
                                                'h-full rounded-full',
                                                c.riskScore > 70 && 'bg-rose-500',
                                                c.riskScore > 30 && c.riskScore <= 70 && 'bg-amber-500',
                                                c.riskScore <= 30 && 'bg-emerald-500'
                                            )}
                                            style={{ width: `${c.riskScore}%` }}
                                        />
                                    </div>
                                    <span className="text-[11px] font-black text-slate-800">{c.riskScore}%</span>
                                </div>
                            </td>
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-2">
                                    <div className={cn('w-2 h-2 rounded-full', c.status === 'At Risk' ? 'bg-rose-500' : 'bg-emerald-500')} />
                                    <span className={cn('text-[11px] font-bold uppercase tracking-widest', c.status === 'At Risk' ? 'text-rose-600' : 'text-emerald-600')}>
                                        {c.status}
                                    </span>
                                </div>
                            </td>
                            <td className="px-8 py-6 text-[12px] font-medium text-slate-500 italic">
                                {c.lastActive}
                            </td>
                            <td className="px-8 py-6 text-right">
                                <ChevronRight size={18} className="text-slate-200 group-hover:text-indigo-700 group-hover:translate-x-1 transition-all inline" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

export default CustomerRegistry;
