import React, { useMemo, useState } from 'react';
import { Hexagon, AlertTriangle, TrendingUp } from 'lucide-react';
import { cn } from '@/utils/classnames';

// --- Types ---
interface ProductNode {
    id: string;
    name: string;
    status: 'healthy' | 'risk';
    size: number;
    metric: number; // 0-100 scale
    x: number;      // pixels or percentage
    y: number;      // pixels or percentage
    collisionY: number;
}

interface PortfolioBeeswarmProps {
    products: Array<{ id: string; name: string }>;
    onProductClick: (productId: string) => void;
    timeWindow: string;
}

const PortfolioBeeswarm: React.FC<PortfolioBeeswarmProps> = ({ products, onProductClick, timeWindow }) => {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);

    const nodes = useMemo(() => {
        // Use a consistent seed for deterministic placement that only changes with timeWindow
        const seedBase = timeWindow.length;

        const rawNodes = products.slice(0, 30).map((p, i) => {
            const seed = i + seedBase;
            const random = (s: number) => {
                const x = Math.sin(s) * 10000;
                return x - Math.floor(x);
            };

            const metric = 10 + (random(seed) * 80); // 10% to 90% along X-axis
            const size = 32 + (random(seed + 1) * 12); // Slightly larger for better detail
            const isRisk = random(seed + 2) > 0.7;

            return {
                id: p.id,
                name: p.name,
                status: isRisk ? 'risk' as const : 'healthy' as const,
                size,
                metric,
                x: metric,
                y: 50, // Default center
                collisionY: 0
            };
        });

        // Simple Beeswarm Layout (Collision Avoidance on Y-axis)
        // Sort by X to process linearly
        const sortedNodes = [...rawNodes].sort((a, b) => a.x - b.x);
        const placedNodes: ProductNode[] = [];

        // Configuration for packing
        const margin = 2; // pixel margin between hexes

        sortedNodes.forEach(node => {
            const nodeRadius = (node.size / 2) + 2; // Radius + safety margin
            let bestY = 0;
            let found = false;

            // Search for tightest Y position starting from center line
            // We search in alternating increments from 0 (0, 5, -5, 10, -10, ...)
            for (let i = 0; i < 60; i++) {
                const sign = i % 2 === 0 ? 1 : -1;
                const offset = Math.floor(i / 2) * 8 * sign; // 8px steps

                let collision = false;
                for (let other of placedNodes) {
                    const dx = (node.x - other.x) * 12; // 1% width ~ 12px
                    const dy = offset - other.collisionY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < (nodeRadius + (other.size / 2))) {
                        collision = true;
                        break;
                    }
                }

                if (!collision) {
                    bestY = offset;
                    found = true;
                    break;
                }
            }

            placedNodes.push({
                ...node,
                collisionY: bestY,
                y: 50 + (bestY / 3.2) // Project pixel offset back to percentage
            });
        });

        return placedNodes;
    }, [products, timeWindow]);

    const AXIS_LABELS = [
        { label: 'CRITICAL', pos: 20, color: 'text-rose-700' },
        { label: 'AT-RISK', pos: 40, color: 'text-amber-700' },
        { label: 'STABLE', pos: 60, color: 'text-indigo-700' },
        { label: 'GROWTH', pos: 80, color: 'text-emerald-700' }
    ];

    return (
        <div className="w-full h-full relative overflow-hidden rounded-3xl bg-slate-50 border-2 border-slate-100 shadow-inner p-8">
            {/* Horizontal Center Axis */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2" />

            {/* Vertical Grid Axis Lines */}
            {AXIS_LABELS.map(axis => (
                <div key={axis.label} className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 bottom-0 w-px bg-slate-100" style={{ left: `${axis.pos}%` }} />
                    <div className={`absolute top-4 font-black text-[9px] uppercase tracking-widest ${axis.color}`} style={{ left: `${axis.pos}%`, transform: 'translateX(-50%)' }}>
                        {axis.label}
                    </div>
                </div>
            ))}

            {/* Nodes */}
            {nodes.map((node) => (
                <div
                    key={node.id}
                    className="absolute transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer hover:scale-125 hover:z-50 group"
                    style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: `translate(-50%, -50%)`,
                    }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => onProductClick(node.id)}
                >
                    <div className={cn('relative flex items-center justify-center', node.status === 'healthy' ? 'text-indigo-700' : 'text-rose-700')}>
                        <div className={cn('absolute inset-0 rounded-full blur-xl opacity-30 scale-150', node.status === 'healthy' ? 'bg-indigo-50' : 'bg-rose-50')} />
                        <div className={cn('absolute inset-0 rounded-full scale-110 border', node.status === 'healthy' ? 'border-indigo-100 bg-indigo-50/50' : 'border-rose-100 bg-rose-50/50')} />

                        <div className="relative">
                            <Hexagon
                                size={node.size}
                                fill="white"
                                fillOpacity={1}
                                stroke="currentColor"
                                strokeWidth={2}
                                className="transition-all duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-40">
                                {node.status === 'healthy' ? <TrendingUp size={node.size * 0.4} /> : <AlertTriangle size={node.size * 0.4} />}
                            </div>
                        </div>

                        {/* Status Glow for Risks */}
                        {node.status === 'risk' && (
                            <div className="absolute inset-0 animate-pulse">
                                <Hexagon size={node.size} stroke="currentColor" strokeWidth={4} className="opacity-10" />
                            </div>
                        )}
                    </div>

                    {/* Enhanced Tooltip */}
                    <div className={cn(
                        'absolute top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-2 bg-white border border-slate-200 text-slate-900 rounded-xl shadow-2xl z-50 pointer-events-none transition-all duration-300',
                        hoveredNode === node.id ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90'
                    )}>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{node.name}</span>
                            <div className="flex justify-between items-center gap-4">
                                <span className="text-[8px] font-bold text-slate-400">INDEX SCORE</span>
                                <span className={cn('text-[9px] font-black', node.status === 'risk' ? 'text-rose-700' : 'text-emerald-700')}>
                                    {node.metric.toFixed(0)}
                                </span>
                            </div>
                        </div>
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-t border-l border-slate-200 rotate-45" />
                    </div>
                </div>
            ))}

            {/* Labels at bottom */}
            <div className="absolute bottom-4 right-8 flex gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-50 border border-indigo-100 rounded-sm" />
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Healthy Asset</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-rose-50 border border-rose-100 rounded-sm" />
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Critical Asset</span>
                </div>
            </div>

            {/* Empty state */}
            {nodes.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-xs font-bold uppercase tracking-widest">
                    No Signal Detected
                </div>
            )}
        </div>
    );
};

export default PortfolioBeeswarm;
