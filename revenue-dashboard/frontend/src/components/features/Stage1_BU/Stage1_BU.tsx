import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useBUKPIs } from '@/hooks/useBUKPIs';

// Lazy load chart components
const ProductsBarChart = lazy(() => import('@/components/common/widgets/ProductsBarChart'));
const TopProductsByRevenue = lazy(() => import('@/components/common/charts/TopProductsByRevenue'));
const ProductChurnRisk = lazy(() => import('@/components/common/charts/ProductChurnRisk'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const ResolutionTimeChart = lazy(() => import('@/components/common/charts/ResolutionTimeChart'));
const ChannelUsageChart = lazy(() => import('@/components/common/charts/ChannelUsageChart'));
const CustomerRetentionTrend = lazy(() => import('@/components/common/charts/CustomerRetentionTrend'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50/50 rounded-xl">
        <div className="flex gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

/**
 * Stage1_BU - Business Unit Operating System
 *
 * REFACTORED: Follows Stage0 pattern
 * - Feature folder only has composition
 * - All charts in common/charts/
 * - All hooks in hooks/
 * - Clean, maintainable structure
 */

import { Product } from '@/hooks/useProductsInBU';

interface Stage1BUProps {
    buId?: string | null;
    productsInBU: Product[];
    timeWindow: string;
    updateScope: (key: string, id: string | null) => void;
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    adaptiveViewType: 'visual' | 'dense';
}

const Stage1BU: React.FC<Stage1BUProps> = React.memo(({ buId, productsInBU, updateScope }) => {
    const kpis = useBUKPIs({ buId });

    return (
        <div className="pt-4 px-12 pb-8 animate-in fade-in duration-700">
            <div className="max-w-[2200px] mx-auto w-full space-y-4">

                {/* KPI Cards */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Products in BU (12x2) */}
                        <BentoGridItem size="12x2" title="Products in Business Unit" description="Click any product to drill down" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductsBarChart products={productsInBU} onProductClick={(name) => updateScope('productId', name)} />
                            </Suspense>
                        </BentoGridItem>

                        {/* Row 2: Revenue (4x2) + Churn Risk (4x2) + Retention (4x2) */}
                        <BentoGridItem size="4x2" title="Top Products by Revenue" description="Highest performing products" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <TopProductsByRevenue />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Products by Churn Risk" description="Risk level distribution" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductChurnRisk />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Customer Retention Trend" description="Active customers over time" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <CustomerRetentionTrend />
                            </Suspense>
                        </BentoGridItem>

                        {/* Row 3: Geographic (6x3) + Resolution (3x3) + Channel (3x3) */}
                        <BentoGridItem size="6x3" title="BU Geographic Distribution" description="Countries served by this Business Unit" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <RegionDistribution />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="3x3" title="Resolution Time by Product" description="Average support resolution" showHeader>
                            <div className="flex flex-col h-full w-full justify-center">
                                <Suspense fallback={<ChartLoader />}>
                                    <ResolutionTimeChart />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="3x3" title="Support Channel Usage" description="Primary communication channels" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <ChannelUsageChart />
                            </Suspense>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage1BU.displayName = 'Stage1BU';
export default Stage1BU;
