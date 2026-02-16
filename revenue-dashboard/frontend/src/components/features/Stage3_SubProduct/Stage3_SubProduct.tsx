import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useSubProductKPIs } from '@/hooks/useSubProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';

// Lazy load chart components - Stage 3 (Sub-Product Level)
const ProductItemsList = lazy(() => import('@/components/common/charts/ProductItemsList/ProductItemsList'));
const ProductItemsByRevenue = lazy(() => import('@/components/common/charts/ProductItemsByRevenue/ProductItemsByRevenue'));
const SubProductRevenueTrendChart = lazy(() => import('@/components/common/charts/SubProductRevenueTrendChart'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50/50 rounded-xl">
        <div className="flex gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

import { SubProduct } from '@/hooks/useSubProducts';
import { ProductItem } from '@/hooks/useProductItems';

interface Stage3SubProductProps {
    subItems: SubProduct[];
    scope: {
        productId?: string | null;
        subProductId?: string | null;
    };
    productItems: ProductItem[];
    enrichedItemMetrics: any[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage3SubProduct: React.FC<Stage3SubProductProps> = React.memo(({ productItems, updateScope, scope, subItems }) => {
    // scope.subProductId contains the sub-product name (from SubProductsList.id = subProductName)
    const mainSubProductName = scope.subProductId || undefined;
    // scope.productId contains the product name (for aggregate charts)
    const mainProductName = scope.productId || undefined;

    const kpis = useSubProductKPIs(mainSubProductName);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                <KPIGrid kpis={kpis} />

                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Product Items List (6x3) + Product Items by Revenue (6x3) */}
                        <BentoGridItem size="6x3" title="Product Items" description="Interactive list with drill-down capability" showHeader noPadding>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductItemsList subProductName={mainSubProductName} onProductItemClick={(name) => updateScope('itemId', name)} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Top Product Items by Revenue" description="Bar chart showing product item revenue ranking" showHeader noPadding>
                            <div className="h-[580px] w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ProductItemsByRevenue subProductName={mainSubProductName} height="100%" onProductItemClick={(name) => updateScope('itemId', name)} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Sub-Product Revenue Trend (4x2) + Monthly Churn Timeline (4x2) + Overall Churn Distribution (4x2) */}
                        <BentoGridItem size="4x2" title="Sub-Product Monthly Revenue" description="Revenue trends for this sub-product" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <SubProductRevenueTrendChart subProductName={mainSubProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Monthly Churn Timeline" description="Product-level churn trends" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <MonthlyChurnRate productName={mainProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Overall Churn Distribution" description="Cumulative churn status distribution" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChurnDistribution subProductName={mainSubProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 3: Open vs Closed Tickets (4x2) + Geographic (4x2) + Channel Usage (4x2) */}
                        <BentoGridItem size="4x2" title="Open vs Closed Tickets" description="Product-level ticket status" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <OpenVsClosedTickets productId={mainProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Geographic Distribution" description="Product-level regional performance" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <RegionDistribution productName={mainProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Channel Usage" description="Product-level channel distribution" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChannelUsage productName={mainProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage3SubProduct.displayName = 'Stage3SubProduct';
export default Stage3SubProduct;
