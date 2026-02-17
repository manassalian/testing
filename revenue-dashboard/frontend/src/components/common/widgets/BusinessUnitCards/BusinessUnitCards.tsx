import React from 'react';
import { Building2, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { useBusinessUnits } from '@/hooks/useBusinessUnits';
import { useSelectedBuStore } from '@/store/selectedBuStore';

interface BusinessUnitCardsProps {
    onBUSelect: (buId: string) => void;
}

const BusinessUnitCards: React.FC<BusinessUnitCardsProps> = ({ onBUSelect }) => {
    // ✅ OPTIMIZED: Only call hook when component is actually rendered
    // This prevents BU-level API calls when user is at deeper stages (product item level)
    const businessUnits = useBusinessUnits();
    const setSelectedBu = useSelectedBuStore(state => state.setSelectedBu);

    // Show loading skeleton
    if (!businessUnits || businessUnits.length === 0) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white/50 border border-brand-100/50 rounded-3xl p-6 min-h-[220px] animate-pulse flex flex-col justify-between">
                        <div className="h-6 bg-brand-100/50 rounded-xl w-3/4 mb-4"></div>
                        <div className="h-10 bg-brand-200/50 rounded-2xl w-1/2 mb-4"></div>
                        <div className="flex gap-4 mt-auto">
                            <div className="h-4 bg-brand-100/50 rounded-lg w-1/3"></div>
                            <div className="h-4 bg-brand-100/50 rounded-lg w-1/3"></div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // Helper to parse revenue string to number for sorting
    const parseRevenue = (rev: string) => {
        const num = parseFloat(rev.replace(/[^0-9.]/g, ''));
        if (rev.includes('B')) return num * 1000;
        if (rev.includes('M')) return num;
        if (rev.includes('K')) return num / 1000;
        return num;
    };

    // Sort by revenue descending
    const sortedBUs = [...businessUnits].sort((a, b) =>
        parseRevenue(b.stats.revenue) - parseRevenue(a.stats.revenue)
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
            {sortedBUs.map((bu) => (
                <div
                    key={bu.id}
                    onClick={() => {
                        setSelectedBu(bu.id, bu.name);
                        onBUSelect(bu.id);
                    }}
                    className={cn(
                        "group relative rounded-[1.5rem] p-5 flex flex-col justify-between cursor-pointer",
                        "bg-white border-2 border-slate-100",
                        "transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        "hover:shadow-2xl hover:-translate-y-2 hover:border-brand-200"
                    )}
                >
                    {/* Header: BU Name */}
                    <div className="flex flex-col gap-1 mb-5">
                        <div className="flex items-center gap-3 mb-2 opacity-50">
                            <Building2 size={18} className="text-slate-400 group-hover:text-brand-500 transition-colors duration-300" />
                            <span className="h-px flex-1 bg-slate-100"></span>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight leading-none group-hover:text-brand-700 transition-colors">
                            {bu.name}
                        </h3>
                    </div>

                    {/* Main Value: Revenue */}
                    <div className="mb-5">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-3xl font-black text-slate-900 tracking-tighter drop-shadow-sm group-hover:text-brand-900 transition-colors">
                                ${bu.stats.revenue}
                            </span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                ARR
                            </span>
                        </div>
                    </div>

                    {/* Footer: Metrics */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                        <div className="flex flex-col">
                            <span className="text-lg font-black text-slate-700 group-hover:text-slate-900 transition-colors">
                                {bu.stats.products}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                Products
                            </span>
                        </div>
                        <div className="flex flex-col border-l border-slate-50 pl-4">
                            <span className="text-lg font-black text-slate-700 group-hover:text-slate-900 transition-colors">
                                {bu.stats.customers.toLocaleString()}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                Customers
                            </span>
                        </div>
                    </div>

                    {/* Decorative Arrow */}
                    <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
                        <ArrowRight className="text-brand-500" size={18} />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BusinessUnitCards;
