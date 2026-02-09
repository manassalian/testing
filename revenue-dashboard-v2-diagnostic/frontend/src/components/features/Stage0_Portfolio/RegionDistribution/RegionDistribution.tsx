import React, { useState, useMemo } from 'react';
import { PieChart, Users, Building2 } from 'lucide-react';
import { getCustomers } from '../../../../mocks/data/transformers';

const RegionDistribution: React.FC = () => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    // Dynamic Data Aggregation
    const chartData = useMemo(() => {
        const customers = getCustomers();
        const stats = new Map<string, { revenue: number; count: number; code: string }>();

        // 1. Aggregate real data
        customers.forEach(c => {
            const countryName = c.country;
            // Assuming mock data uses full country names like "Norway", "Denmark".
            // We can derive a pseudo-code or just use the first 2 letters if actual ISO codes aren't available on the customer object.
            // Looking at previous mock data usage, it seems like we just have 'country' string.

            const current = stats.get(countryName) || { revenue: 0, count: 0, code: countryName.substring(0, 2).toUpperCase() };
            stats.set(countryName, {
                revenue: current.revenue + c.revenue,
                count: current.count + 1,
                code: current.code
            });
        });

        // 2. Transform to array
        const mappedData = Array.from(stats.entries()).map(([name, stat]) => {
            return {
                id: name.toLowerCase(),
                name,
                code: stat.code,
                flag: '🏳️', // Default flag or could implement a small lookup if really needed for just flags, but user said "don't use flag colors".
                // If we want real flags we'd need a tiny library or a map, but sticking to "20+ countries derived from data".
                // For now, let's omit the static config entirely as requested.
                revenue: stat.revenue / 1000000,
                customers: stat.count,
                productCount: Math.ceil(stat.count * 0.8)
            };
        });

        // 3. Sort by revenue descending
        const sortedData = mappedData.sort((a, b) => b.revenue - a.revenue);

        // 4. Assign Gradient Colors based on sorted index
        const totalItems = sortedData.length;
        return sortedData.map((item, index) => {
            const ratio = index / totalItems;
            const h = 260 - (ratio * 40); // 260 -> 220
            const s = 80 - (ratio * 20);  // 80% -> 60%
            const l = 35 + (ratio * 55);  // 35% -> 90%

            return {
                ...item,
                color: `hsl(${h}, ${s}%, ${l}%)`
            };
        });
    }, []);

    const totalRev = useMemo(() => chartData.reduce((acc, curr) => acc + curr.revenue, 0), [chartData]);

    const slices = useMemo(() => {
        let currentAngle = 0;
        return chartData.map(c => {
            const angle = (c.revenue / totalRev) * 360;
            const slice = {
                id: c.id,
                name: c.name,
                flag: c.flag,
                start: currentAngle,
                angle: angle,
                color: c.color // Use generated gradient color
            };
            currentAngle += angle;
            return slice;
        });
    }, [chartData, totalRev]);

    const getArcPath = (startAngle: number, endAngle: number, radius: number, innerRadius: number) => {
        // Convert to radians, subtracting 90 degrees to start at 12 o'clock
        const startRad = (startAngle - 90) * Math.PI / 180;
        const endRad = (endAngle - 90) * Math.PI / 180;

        // Calculate points
        const x1 = 50 + radius * Math.cos(startRad);
        const y1 = 50 + radius * Math.sin(startRad);
        const x2 = 50 + radius * Math.cos(endRad);
        const y2 = 50 + radius * Math.sin(endRad);

        const ix1 = 50 + innerRadius * Math.cos(endRad);
        const iy1 = 50 + innerRadius * Math.sin(endRad);
        const ix2 = 50 + innerRadius * Math.cos(startRad);
        const iy2 = 50 + innerRadius * Math.sin(startRad);

        // Adjust for full circle or large arc
        const largeArc = endAngle - startAngle <= 180 ? 0 : 1;

        return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;
    };

    const activeCountry = chartData.find(c => c.id === hoveredId);

    return (
        <div className="w-full h-full bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col relative overflow-hidden group hover:border-indigo-200 transition-colors">
            <div className="flex justify-between items-start mb-4 shrink-0">
                <div>
                    <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 leading-none mb-2">Regional Distribution</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hover to explore territory revenue</p>
                </div>
                <PieChart size={20} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </div>

            <div className="flex-1 flex items-center justify-center relative">
                {/* SVG Chart */}
                <svg viewBox="0 0 100 100" className="w-[380px] h-[380px] transition-transform duration-700 hover:scale-105">
                    {slices.map((s) => {
                        const isHovered = hoveredId === s.id;
                        return (
                            <path
                                key={s.id}
                                d={getArcPath(s.start, s.start + s.angle, isHovered ? 48 : 45, isHovered ? 27 : 30)}
                                fill={s.color}
                                className="cursor-pointer transition-all duration-300 ease-out"
                                stroke="white"
                                strokeWidth={isHovered ? 0.8 : 0.5}
                                onMouseEnter={() => setHoveredId(s.id)}
                                onMouseLeave={() => setHoveredId(null)}
                            />
                        );
                    })}
                    {/* Inner Circle background */}
                    <circle cx="50" cy="50" r="25" fill="white" className="pointer-events-none" />

                    {/* Center Text */}
                    {activeCountry && (
                        <>
                            <text x="50" y="40" textAnchor="middle" className="text-[8px] animate-in fade-in zoom-in duration-200">{activeCountry.flag}</text>
                            <text x="50" y="48" textAnchor="middle" className="text-[6px] font-black uppercase text-indigo-600 tracking-tighter fill-indigo-600 animate-in fade-in zoom-in duration-200">{activeCountry.name}</text>
                            <text x="50" y="58" textAnchor="middle" className="text-[9px] font-black text-slate-900 fill-current animate-in fade-in slide-in-from-bottom-1 duration-200">${activeCountry.revenue.toFixed(1)}M</text>
                            <text x="50" y="66" textAnchor="middle" className="text-[4px] font-bold text-slate-400 uppercase tracking-widest fill-current">{((activeCountry.revenue / totalRev) * 100).toFixed(1)}% Share</text>
                        </>
                    )}
                </svg>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
                {chartData.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{item.name}</span>
                    </div>
                ))}
            </div>

            {/* Decorative background blob */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-50/50 rounded-full blur-3xl -z-0 pointer-events-none" />
        </div>
    );
};

export default RegionDistribution;
