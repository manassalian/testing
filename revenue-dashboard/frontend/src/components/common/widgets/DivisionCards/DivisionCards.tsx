import React from 'react';
import { Building2, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { useDivisions } from '@/hooks/hierarchy/useDivisions';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { ChartLoader } from '@/components/common/loaders';

interface DivisionCardsProps {
    onDivisionSelect: (divisionName: string) => void;
}

const DivisionCards: React.FC<DivisionCardsProps> = ({ onDivisionSelect }) => {
    // ✅ OPTIMIZED: Only call hook when component is actually rendered
    // This prevents division-level API calls when user is at deeper stages (product item level)
    const divisions = useDivisions();
    const setSelectedDivision = useSelectedDivisionStore(state => state.setSelectedDivision);

    // Show loading skeleton with 3-dot animation
    if (!divisions || divisions.length === 0) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white border-2 border-slate-100 rounded-[1.5rem] p-5 min-h-[220px] flex items-center justify-center">
                        <ChartLoader />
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
    const sortedDivisions = [...divisions].sort((a, b) =>
        parseRevenue(b.stats.revenue) - parseRevenue(a.stats.revenue)
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
            {sortedDivisions.map((division) => (
                <div
                    key={division.id}
                    onClick={() => {
                        setSelectedDivision(division.id, division.name);
                        onDivisionSelect(division.id);
                    }}
                    className={cn(
                        "group relative rounded-[1.5rem] p-5 flex flex-col justify-between cursor-pointer",
                        "bg-white border-2 border-slate-100",
                        "transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        "hover:shadow-2xl hover:-translate-y-2 hover:border-brand-200"
                    )}
                >
                    {/* Header: Division Name */}
                    <div className="flex flex-col gap-1 mb-5">
                        <div className="flex items-center gap-3 mb-2 opacity-50">
                            <Building2 size={18} className="text-slate-400 group-hover:text-brand-500 transition-colors duration-300" />
                            <span className="h-px flex-1 bg-slate-100"></span>
                        </div>
                        <h3 className="text-lg font-black text-brand-900 uppercase tracking-tight leading-none group-hover:text-brand-700 transition-colors">
                            {division.name}
                        </h3>
                    </div>

                    {/* Main Value: Revenue */}
                    <div className="mb-5">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-3xl font-black text-brand-900 tracking-tighter drop-shadow-sm group-hover:text-brand-800 transition-colors">
                                ${division.stats.revenue}
                            </span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                ARR
                            </span>
                        </div>
                    </div>

                    {/* Footer: Metrics (Business Units and Products) */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                        <div className="flex flex-col">
                            <span className="text-lg font-black text-brand-900 group-hover:text-brand-700 transition-colors">
                                {division.stats.businessUnits}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                Business Units
                            </span>
                        </div>
                        <div className="flex flex-col border-l border-slate-50 pl-4">
                            <span className="text-lg font-black text-brand-900 group-hover:text-brand-700 transition-colors">
                                {division.stats.products}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                Products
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

export default DivisionCards;
