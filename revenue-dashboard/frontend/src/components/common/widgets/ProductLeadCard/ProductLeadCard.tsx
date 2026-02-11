import React from 'react';
import { Activity } from 'lucide-react';
import MicroBar from '@/components/storage/components/MicroBar/MicroBar';

interface ProductLeadCardProps {
    product: any;
    onClick: (id: string) => void;
}

const ProductLeadCard: React.FC<ProductLeadCardProps> = ({ product, onClick }) => (
    <button
        onClick={() => (product.onClick ? product.onClick(product.id) : onClick(product.id))}
        className="w-full text-left bg-white/70 backdrop-blur-md border border-slate-200 rounded-xl p-5 hover:border-indigo-200 hover:shadow-xl transition-all group flex flex-col gap-4 relative overflow-hidden shadow-sm"
    >
        <div className="absolute top-0 right-0 w-32 h-20 opacity-5 group-hover:opacity-10 transition-opacity translate-x-12 -translate-y-4 group-hover:translate-x-8">
            <Activity size={80} className="text-indigo-700" />
        </div>

        <div className="flex justify-between items-start relative z-10">
            <div className="flex flex-col">
                <span className="text-[13px] font-black text-slate-800 uppercase tracking-tighter leading-tight mb-1 group-hover:text-indigo-700 transition-colors line-clamp-1">{product.name}</span>
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-1.5 py-0.5 bg-slate-50/50 rounded border border-slate-100">PROD-ID-{product.id.slice(0, 4)}</span>
                    {product.isNew && <span className="text-[8px] font-black bg-indigo-50 text-indigo-700 px-1.5 rounded-sm uppercase border border-indigo-100">New</span>}
                </div>
            </div>
            <div className="flex flex-col items-end shrink-0">
                <span className="text-[15px] font-black text-slate-800 leading-none">{product.revenue}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Budgetary ARR</span>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase">
                    <span className="text-slate-400">Churn Risk</span>
                    <span className={product.trend === 'risk' ? 'text-rose-600' : 'text-emerald-600'}>{product.churn}</span>
                </div>
                <MicroBar val={parseFloat(product.churn) * 10} color={product.trend === 'risk' ? 'bg-rose-500' : 'bg-emerald-500'} />
            </div>
            <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase">
                    <span className="text-slate-400">Sector Share</span>
                    <span className="text-slate-800">{product.share}%</span>
                </div>
                <MicroBar val={product.share} color="bg-indigo-500" />
            </div>
        </div>
    </button>
);

export default ProductLeadCard;
