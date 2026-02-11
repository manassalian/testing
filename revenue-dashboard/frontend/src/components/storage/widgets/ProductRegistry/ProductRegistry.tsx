import React from 'react';
import { ChevronRight } from 'lucide-react';
import MicroBar from '@/components/storage/components/MicroBar/MicroBar';
import { cn } from '@/utils/classnames';

interface ProductRegistryProps {
    products: any[];
    onSelect: (id: string) => void;
}

const ProductRegistry: React.FC<ProductRegistryProps> = ({ products, onSelect }) => (
    <div className="border border-slate-200 rounded-xl bg-white/70 backdrop-blur-md overflow-hidden shadow-sm shadow-slate-100 flex-1 flex flex-col min-h-0">
        <div className="overflow-y-auto flex-1">
            <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-slate-50/80 backdrop-blur-sm border-b border-slate-200 z-20">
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
                            className="hover:bg-indigo-50/30 transition-colors cursor-pointer group"
                        >
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-[12px] font-bold text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">{p.name}</span>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">ID: {p.id.toUpperCase()}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <span className="text-[12px] font-black text-slate-800">{p.revenue}</span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-3">
                                    <div className={cn('w-2 h-2 rounded-full', p.trend === 'risk' ? 'bg-rose-500' : 'bg-emerald-500')} />
                                    <span className={cn('text-[11px] font-black', p.trend === 'risk' ? 'text-rose-600' : 'text-emerald-600')}>{p.churn}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="w-32">
                                    <MicroBar val={p.share} color={p.trend === 'risk' ? 'bg-rose-500' : 'bg-indigo-500'} />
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

export default ProductRegistry;
