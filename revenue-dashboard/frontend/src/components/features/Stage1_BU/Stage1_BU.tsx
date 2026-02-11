import React, { lazy, Suspense } from 'react';
import { Search } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useBUKPIs } from '@/hooks/useBUKPIs';

// Lazy load heavy components
const DensityCloud = lazy(() => import('@/components/common/charts/DensityCloud/DensityCloud'));
const GeoMatrix = lazy(() => import('@/components/common/charts/GeoMatrix/GeoMatrix'));
const ProductRegistry = lazy(() => import('@/components/common/widgets/ProductRegistry/ProductRegistry'));
const ProductLeadCard = lazy(() => import('@/components/common/widgets/ProductLeadCard/ProductLeadCard'));
const RiskSignalFeed = lazy(() => import('@/components/common/widgets/RiskSignalFeed/RiskSignalFeed'));

// Simple loading placeholder for components
const ComponentLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-lg">
        <div className="flex gap-2">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

/**
 * Stage1_BU - Business Unit Operating System
 *
 * REFACTORED: Now uses BentoGrid v2 (150px unit system)
 * Follows best practices: Clean layout with unit-based sizing
 *
 * Layout Structure:
 * - KPIs: Full width (12x1) - 6 KPI cards
 * - Row 1: DensityCloud (9x3) + GeoMatrix (3x3) = 450px tall
 * - Row 2: Product Portfolio (9x4) + RiskSignalFeed (3x4) = 600px tall
 */

interface Stage1BUProps {
    productsInBU: any[];
    timeWindow: string;
    updateScope: (key: string, id: string | null) => void;
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    adaptiveViewType: 'visual' | 'dense';
}

const Stage1BU: React.FC<Stage1BUProps> = React.memo(({
    productsInBU,
    timeWindow,
    updateScope,
    searchQuery,
    setSearchQuery,
    adaptiveViewType
}) => {
    // Get KPI data using hook (follows best practices)
    const kpis = useBUKPIs();

    return (
        <div className="pt-4 px-12 pb-8 animate-in fade-in duration-700">
            <div className="max-w-[2200px] mx-auto w-full space-y-4">

                {/* Top Level KPIs - Direct KPIGrid usage */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid - Direct composition */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: DensityCloud (9x3) + GeoMatrix (3x3) */}
                        <BentoGridItem size="9x3" title="Revenue Distribution" description="Product revenue density visualization" showHeader>
                            <div className="flex flex-col h-full w-full">
                                <div className="flex-1 w-full min-h-[350px]">
                                    <Suspense fallback={<ComponentLoader />}>
                                        <DensityCloud
                                            products={productsInBU}
                                            onProductClick={(id) => updateScope('productId', id)}
                                            timeWindow={timeWindow}
                                        />
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="3x3" title="Geographic Matrix" showHeader>
                            <div className="flex flex-col h-full w-full">
                                <div className="flex-1 w-full min-h-[350px]">
                                    <Suspense fallback={<ComponentLoader />}>
                                        <GeoMatrix products={productsInBU} />
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Product Portfolio (9x4) + RiskSignalFeed (3x4) */}
                        <BentoGridItem size="9x4" noPadding>
                            <div className="flex flex-col h-full w-full p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <h3 className="text-[14px] font-black text-slate-800 uppercase tracking-widest leading-none">
                                            Product Portfolio Stage
                                        </h3>
                                        <div className="h-4 w-px bg-slate-200" />
                                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50/50 border border-indigo-100 px-3 py-1 rounded-full">
                                            {productsInBU.length} IDENTIFIED TARGETS
                                        </span>
                                    </div>
                                    <div className="relative group">
                                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="FILTER PRODUCT LIST..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="h-9 w-64 bg-white/80 border border-slate-200 rounded-lg pl-10 pr-4 text-[11px] font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50/50 transition-all shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1 overflow-auto">
                                    <Suspense fallback={<ComponentLoader />}>
                                        {adaptiveViewType === 'visual' ? (
                                            <div className="grid grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-500">
                                                {productsInBU.map((p: any) => (
                                                    <ProductLeadCard key={p.id} product={p} onClick={() => updateScope('productId', p.id)} />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="h-full flex animate-in fade-in slide-in-from-bottom-4 duration-500">
                                                <ProductRegistry products={productsInBU} onSelect={(id) => updateScope('productId', id)} />
                                            </div>
                                        )}
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="3x4" title="Risk Signal Feed" description="Live monitoring & alerts" showHeader>
                            <div className="flex flex-col h-full w-full">
                                <div className="flex-1 w-full overflow-auto">
                                    <Suspense fallback={<ComponentLoader />}>
                                        <RiskSignalFeed />
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage1BU.displayName = 'Stage1BU';

export default Stage1BU;
