import React from 'react';
import { cn } from '@/utils/classnames';

interface MosaicItem {
    id: string;
    name: string;
    revenue: number; // 0-100 scale
    risk: number;    // 0-100 scale
}

interface MosaicGridProps {
    items: MosaicItem[];
    onSelect: (id: string) => void;
}

const MosaicGrid: React.FC<MosaicGridProps> = ({ items, onSelect }) => {
    // Sort items by revenue to determine dominance
    const sortedItems = [...items].sort((a, b) => b.revenue - a.revenue);

    const getTileStyle = (index: number) => {
        // Layout Logic:
        // Top 1: Big Square (2x2)
        // 2-3: Wide Rect (2x1)
        // Rest: Small Square (1x1)
        if (index === 0) return 'col-span-2 row-span-2';
        if (index < 3) return 'col-span-2 row-span-1';
        return 'col-span-1 row-span-1';
    };

    const getTileColor = (risk: number) => {
        if (risk > 60) return `bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100`; // High Risk
        if (risk > 30) return `bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100`; // Med Risk
        return `bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100`; // Safe
    };

    return (
        <div className="w-full h-full grid grid-cols-4 auto-rows-[100px] gap-2 p-1">
            {sortedItems.map((item, i) => (
                <div
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    className={cn(getTileStyle(i), getTileColor(item.risk), 'border rounded-xl p-4 shadow-sm cursor-pointer transition-all hover:scale-[1.02] hover:shadow-md active:scale-95 flex flex-col justify-between group relative overflow-hidden')}
                >
                    {/* Decorative pattern for volume hint */}
                    <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900 to-transparent" />

                    <div className="relative z-10 flex justify-between items-start">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-80 truncate max-w-[80%]">{item.name}</span>
                        {item.risk > 60 && <div className="w-2 h-2 bg-rose-700 rounded-full animate-pulse" />}
                    </div>

                    <div className="relative z-10">
                        <span className="text-xl font-black tracking-tighter">${item.revenue.toFixed(1)}M</span>
                        <div className="text-[9px] font-bold opacity-60 uppercase">Contribution</div>
                    </div>
                </div>
            ))}

            {items.length === 0 && (
                <div className="col-span-4 h-32 flex items-center justify-center text-slate-400 text-xs font-bold uppercase tracking-widest border-2 border-dashed border-slate-200 rounded-xl">
                    No Sub-Components Identified
                </div>
            )}
        </div>
    );
};

export default MosaicGrid;
