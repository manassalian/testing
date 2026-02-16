import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useProductKPIs } from '@/hooks/useProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';

// Lazy load chart components (aligned with PRD 5.3)
const ProductItemsList = lazy(() => import('@/components/common/charts/ProductItemsList/ProductItemsList'));
const ProductItemsByRevenue = lazy(() => import('@/components/common/charts/ProductItemsByRevenue/ProductItemsByRevenue'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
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

/**
 * Stage2_Product - Product Deep Dive
 *
 * PRD 5.3: Product Dashboard
 * - 5 KPIs (Total Revenue, Avg Revenue, Ticket Resolution %, Churn Rate, Total Support Tickets)
 * - 7 Charts as per PRD specification
 */

import { Product } from '@/hooks/useProductsInBU';
import { SubProduct } from '@/hooks/useSubProducts';

interface Stage2ProductProps {
    productsInBU: Product[];
    scope: { productId?: string | null };
    subItems: SubProduct[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage2Product: React.FC<Stage2ProductProps> = React.memo(({ subItems, updateScope, productsInBU, scope }) => {
    // scope.productId contains the product name (from ProductsList.id = productName)
    const mainProductName = scope.productId || undefined;

    const kpis = useProductKPIs(mainProductName);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* KPI Cards */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid - PRD 5.3 Specification */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Product Items List (6x3) + Product Items By Revenue (6x3) */}
                        <BentoGridItem size="6x3" title="Product Items By Revenue" description="Revenue-ranked product items with drill-down" showHeader noPadding>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductItemsList productName={mainProductName} onProductItemClick={(id: string) => updateScope('itemId', id)} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Top Product Items by Revenue" description="Bar chart showing product item revenue ranking" showHeader noPadding>
                            <div className="h-[580px] w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ProductItemsByRevenue productName={mainProductName} height="100%" onProductItemClick={(id: string) => updateScope('itemId', id)} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Monthly Revenue (4x2) + Monthly Churn Timeline (4x2) + Overall Churn Distribution (4x2) */}
                        <BentoGridItem size="4x2" title="Monthly Revenue" description="Revenue trends for this product" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <RevenueTrend productName={mainProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Monthly Churn Timeline" description="Churn trends over time" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <MonthlyChurnRate buId={null} productName={mainProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Overall Churn Distribution" description="Cumulative churn status distribution" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChurnDistribution productName={mainProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 3: Open vs Closed Tickets (4x2) + Geographic (4x2) + Channel Usage (4x2) */}
                        <BentoGridItem size="4x2" title="Open vs Closed Tickets" description="Ticket status breakdown" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <OpenVsClosedTickets productId={mainProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Geographic Revenue + Churn" description="Regional performance with churn overlay" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <RegionDistribution buId={null} productName={mainProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Channel Usage" description="Channel distribution for this product" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChannelUsage buId={null} productName={mainProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage2Product.displayName = 'Stage2Product';
export default Stage2Product;
