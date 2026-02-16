import React from 'react';
import { Building2, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { useBusinessUnits } from '@/hooks/useBusinessUnits';
import { useSelectedBuStore } from '@/store/selectedBuStore';

interface BusinessUnitCardsProps {
    onBUSelect: (buId: string) => void;
}

const BusinessUnitCards: React.FC<BusinessUnitCardsProps> = ({ onBUSelect }) => {
    const businessUnits = useBusinessUnits();
    const setSelectedBu = useSelectedBuStore(state => state.setSelectedBu);

    // Show loading skeleton while data loads
    if (!businessUnits || businessUnits.length === 0) {
        return (
            <div className="grid grid-cols-2 gap-3 h-full">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-3 min-h-[140px] animate-pulse">
                        <div className="h-4 bg-slate-200 rounded w-1/2 mb-2"></div>
                        <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-3 h-full">
            {businessUnits.map((bu) => {
                const isHighRisk = bu.stats.risk === 'High';

                return (
                    <div
                        key={bu.id}
                        onClick={() => {
                            console.log('[BusinessUnitCards] Clicked BU:', { id: bu.id, name: bu.name });
                            // Store selected BU in global store
                            setSelectedBu(bu.id, bu.name);
                            // Trigger parent callback
                            onBUSelect(bu.id);
                        }}
                        className="group relative bg-white border border-slate-200 rounded-2xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:border-indigo-300 hover:shadow-lg hover:scale-[1.02] active:scale-95 shadow-sm min-h-[140px]"
                    >
                        {/* Growth Badge */}
                        <div className="flex justify-end items-start">
                            <div className={cn(
                                'flex items-center gap-1 text-[8px] font-black uppercase tracking-tight px-1.5 py-0.5 rounded-md',
                                bu.stats.growth.startsWith('+') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                            )}>
                                {bu.stats.growth.startsWith('+') ? <TrendingUp size={9} strokeWidth={3} /> : <AlertTriangle size={9} strokeWidth={3} />}
                                {bu.stats.growth}
                            </div>
                        </div>

                        {/* BU Name */}
                        <div className="flex-1 flex flex-col justify-center">
                            <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
                                {bu.name}
                            </h4>
                            <div className="flex items-baseline gap-1">
                                <span className="text-lg font-black text-slate-800 tracking-tighter">${bu.stats.revenue}</span>
                                <span className="text-[8px] font-bold text-slate-400 uppercase">ARR</span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                                {bu.stats.products} Products
                            </span>
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                                {bu.stats.customers.toLocaleString()} Customers
                            </span>
                        </div>

                        {/* Decorative accent */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform rounded-t-2xl" />
                    </div>
                );
            })}
        </div>
    );
};

export default BusinessUnitCards;
