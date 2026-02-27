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

    if (!divisions || divisions.length === 0) {
        return (
            <div className="flex items-center justify-center py-16">
                <ChartLoader />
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

    const count = sortedDivisions.length;

    // Dynamically derive grid and sizing based on card count for balanced, airy layouts
    const gridClass =
        count === 1 ? 'flex justify-center' :
        count === 2 ? 'grid grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto w-full' :
        count === 3 ? 'grid grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto w-full' :
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4';

    // Cards grow taller when there are fewer of them
    const cardMinHeight =
        count === 1 ? 'min-h-[420px]' :
        count === 2 ? 'min-h-[360px]' :
        count === 3 ? 'min-h-[300px]' :
        'min-h-[220px]';

    // Internal text scales up for fewer, larger cards
    const revenueFontSize =
        count <= 2 ? 'text-5xl' :
        count === 3 ? 'text-4xl' :
        'text-3xl';

    const metricFontSize =
        count <= 2 ? 'text-2xl' : 'text-lg';

    const cardPadding =
        count <= 2 ? 'p-8' : count === 3 ? 'p-6' : 'p-5';

    return (
        <div className={`${gridClass} gap-6 h-full`}>
            {sortedDivisions.map((division) => (
                <div
                    key={division.id}
                    onClick={() => {
                        setSelectedDivision(division.id, division.name);
                        onDivisionSelect(division.id);
                    }}
                    className={cn(
                        "group relative rounded-[1.5rem] flex flex-col justify-between cursor-pointer",
                        "bg-white border-2 border-slate-100",
                        "transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        "hover:shadow-2xl hover:-translate-y-2 hover:border-brand-200",
                        cardMinHeight,
                        cardPadding,
                        count === 1 && "w-full max-w-lg"
                    )}
                >
                    {/* Header: Division Name */}
                    <div className="flex flex-col gap-1 mb-5">
                        <div className="flex items-center gap-3 mb-2 opacity-50">
                            <Building2 size={18} className="text-slate-400 group-hover:text-brand-500 transition-colors duration-300" />
                            <span className="h-px flex-1 bg-slate-100"></span>
                        </div>
                        <h3 className={`${count <= 2 ? 'text-2xl' : count === 3 ? 'text-xl' : 'text-lg'} font-bold text-brand-900 uppercase tracking-tight leading-none group-hover:text-brand-700 transition-colors`}>
                            {division.name}
                        </h3>
                    </div>

                    {/* Main Value: Revenue */}
                    <div className="mb-5">
                        <div className="flex items-baseline gap-1.5">
                            <span className={`${revenueFontSize} font-bold text-brand-900 tracking-tighter drop-shadow-sm group-hover:text-brand-800 transition-colors`}>
                                ${division.stats.revenue}
                            </span>
                            <span className={`${count <= 2 ? 'text-sm' : 'text-xs'} font-bold text-slate-400 uppercase tracking-widest`}>
                                ARR
                            </span>
                        </div>
                    </div>

                    {/* Footer: Metrics (Business Units) */}
                    <div className="pt-4 border-t border-slate-50">
                        <div className="flex flex-col">
                            <span className={`${metricFontSize} font-bold text-brand-900 group-hover:text-brand-700 transition-colors`}>
                                {division.stats.businessUnits}
                            </span>
                            <span className={`${count <= 2 ? 'text-[11px]' : 'text-[9px]'} font-bold text-slate-400 uppercase tracking-widest`}>
                                Business Units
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
