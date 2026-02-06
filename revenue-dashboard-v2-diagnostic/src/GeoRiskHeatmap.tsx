import React, { useMemo, useState } from 'react';
import { AlertTriangle, TrendingUp } from 'lucide-react';

// --- Types ---
interface GeoRiskHeatmapProps {
    products: Array<{ id: string; name: string }>;
}

interface CellData {
    productId: string;
    country: string;
    flag: string;
    revenue: number; // 0-100 scale for intensity
    risk: number;    // 0-100 scale for intensity
}

const COUNTRIES = [
    { code: 'UK', flag: '🇬🇧' },
    { code: 'DE', flag: '🇩🇪' },
    { code: 'FR', flag: '🇫🇷' },
    { code: 'US', flag: '🇺🇸' },
    { code: 'JP', flag: '🇯🇵' },
    { code: 'DK', flag: '🇩🇰' },
    { code: 'NO', flag: '🇳🇴' },
    { code: 'SE', flag: '🇸🇪' }
];

const GeoRiskHeatmap: React.FC<GeoRiskHeatmapProps> = ({ products }) => {
    const [hoveredCell, setHoveredCell] = useState<{ r: number, c: number, data: CellData } | null>(null);

    // Mock Intersection Data Generation
    const gridData = useMemo(() => {
        // Limit to top 10 products for the heatmap to keep it readable in the side panel or bottom section
        const topProducts = products.slice(0, 12);

        return topProducts.map(product => {
            return COUNTRIES.map(country => {
                // Deterministic pseudo-random based on string chars
                const seed = product.id.length + country.code.length;
                const baseRev = (Math.sin(seed) * 10000) % 100;
                const baseRisk = (Math.cos(seed) * 10000) % 100;

                return {
                    productId: product.id,
                    country: country.code,
                    flag: country.flag,
                    revenue: Math.abs(baseRev),
                    risk: Math.abs(baseRisk) > 70 ? Math.abs(baseRisk) : 0 // Only some have high risk
                };
            });
        });
    }, [products]);

    const getCellColor = (cell: CellData) => {
        // Rule: Risk dominates
        if (cell.risk > 40) {
            return `rgba(190, 18, 60, ${Math.max(0.05, cell.risk / 300)})`; // Rose-700 hue in high-transparency pastel
        }

        // Safe Volume
        if (cell.revenue > 20) {
            return `rgba(4, 120, 87, ${Math.max(0.05, cell.revenue / 300)})`; // Emerald-700 hue
        }

        // Neutral
        return '#f8fafc'; // slate-50
    };

    return (
        <div className="w-full flex flex-col pt-2">
            {/* Header Row */}
            <div className="flex mb-4">
                <div className="w-[120px] shrink-0" /> {/* Spacer for labels */}
                <div className="flex-1 flex justify-between gap-1 pr-1">
                    {COUNTRIES.map(c => (
                        <div key={c.code} className="flex-1 flex flex-col items-center gap-1 group/col">
                            <span className="text-[10px] group-hover/col:scale-125 transition-transform cursor-default">{c.flag}</span>
                            <div className="text-[8px] font-black text-slate-400 uppercase">
                                {c.code}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Matrix */}
            <div className="flex flex-col gap-1.5 relative" onMouseLeave={() => setHoveredCell(null)}>
                {gridData.map((row, rIndex) => (
                    <div key={rIndex} className="flex gap-1.5 items-center h-4.5 group/row">
                        {/* Row Label */}
                        <div className="w-[120px] text-[10px] font-black text-slate-500 truncate text-right pr-3 shrink-0 uppercase tracking-tighter group-hover/row:text-indigo-700 transition-colors">
                            {products[rIndex]?.name}
                        </div>

                        {/* Cells */}
                        <div className="flex-1 flex gap-1 h-full pr-1">
                            {row.map((cell, cIndex) => (
                                <div
                                    key={cell.country}
                                    className="flex-1 h-full rounded-[2px] border border-transparent transition-all cursor-crosshair hover:scale-125 hover:z-20 hover:shadow-lg hover:border-slate-200"
                                    style={{
                                        backgroundColor: getCellColor(cell),
                                        borderColor: cell.risk > 40 ? '#ffe4e6' : cell.revenue > 20 ? '#d1fae5' : 'transparent'
                                    }}
                                    onMouseEnter={(e) => {
                                        setHoveredCell({
                                            r: rIndex,
                                            c: cIndex,
                                            data: cell
                                        });
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                ))}

                {/* Floating Tooltip */}
                {hoveredCell && (
                    <div
                        className="absolute z-50 pointer-events-none bg-white border border-slate-200 text-slate-900 p-2.5 rounded-xl shadow-2xl flex flex-col gap-1.5 min-w-[140px] animate-in fade-in zoom-in-95 duration-200"
                        style={{
                            top: `${hoveredCell.r * 22}px`,
                            left: `${130 + (hoveredCell.c * 20)}px`,
                            transform: 'translate(12px, -50%)'
                        }}
                    >
                        <div className="text-[8px] font-black uppercase text-slate-400 tracking-[0.2em] border-b border-slate-100 pb-1">
                            {hoveredCell.data.flag} {hoveredCell.data.country} · {products[hoveredCell.r]?.name}
                        </div>
                        <div className="flex justify-between items-end">
                            <div className="flex flex-col">
                                <span className={`text-[10px] font-black ${hoveredCell.data.risk > 40 ? 'text-rose-700' : 'text-emerald-700'}`}>
                                    {hoveredCell.data.risk > 40 ? `RISK: ${hoveredCell.data.risk.toFixed(0)}%` : 'STABLE ASSET'}
                                </span>
                                <span className="text-[8px] font-bold text-slate-400 uppercase">Rev Index: {hoveredCell.data.revenue.toFixed(0)}</span>
                            </div>
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${hoveredCell.data.risk > 40 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                                {hoveredCell.data.risk > 40 ? <AlertTriangle size={14} /> : <TrendingUp size={14} />}
                            </div>
                        </div>
                    </div>
                )}

                {/* Legend Integrated */}
                <div className="mt-8 flex gap-6 text-[8px] font-black uppercase text-slate-300 justify-end pr-1">
                    <div className="flex items-center gap-1.5 border-r border-slate-100 pr-6">
                        <div className="w-2 h-2 bg-rose-50 border border-rose-100 rounded-sm" />
                        <span className="text-rose-700">Risk Profile</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-emerald-50 border border-emerald-100 rounded-sm" />
                        <span className="text-emerald-700">Stable Flow</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeoRiskHeatmap;
