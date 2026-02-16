import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useBUKPIs } from '@/hooks/useBUKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';

// Lazy load chart components (PRD Section 5.2 - 10 Charts)
const ProductsList = lazy(() => import('@/components/common/charts/ProductsList/ProductsList'));
const ProductsByRevenue = lazy(() => import('@/components/common/charts/ProductsByRevenue/ProductsByRevenue'));
const ProductsByChurnRisk = lazy(() => import('@/components/common/charts/ProductsByChurnRisk/ProductsByChurnRisk'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-lg">
        <div className="flex gap-2">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

/**
 * Stage1_BU - Business Unit Dashboard
 *
 * PRD Section 5.2: BUSINESS UNIT DASHBOARD
 * - 5 KPIs (Total Revenue, Average Revenue, Ticket Resolution %, Churn Rate, Total Support Tickets)
 * - 10 Charts (Top Products, Revenue Ranking, Churn Risk, Monthly Revenue, Tickets, Churn, Geography, Churn Timeline, Tickets Raised, Channels)
 * - Reuses components from Overall Portfolio where applicable
 * - Responsive design using responsive.config.ts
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
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop}`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* Top Level KPIs - Static Display */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Charts - Bento Grid Layout */}
                <BentoGrid gap="md">
                    {/* Row 1: Top Products List (6x3) + Products by Revenue (6x3) */}
                    <BentoGridItem
                        size="6x3"
                        title="Top Products"
                        description="Interactive list with drill-down capability"
                        showHeader
                        noPadding
                    >
                        <Suspense fallback={<ChartLoader />}>
                            <ProductsList buId={buId} onProductClick={(id) => updateScope('productId', id)} />
                        </Suspense>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x3"
                        title="Top Products by Revenue"
                        description="Bar chart showing product revenue ranking"
                        showHeader
                        noPadding
                    >
                        <div className="h-[580px] w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <ProductsByRevenue buId={buId} height="100%" onProductClick={(id) => updateScope('productId', id)} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 2: Products by Churn Risk (12x2) */}
                    <BentoGridItem
                        size="12x2"
                        title="Top Products by Churn Risk"
                        description="Risk-ranked product list"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <ProductsByChurnRisk buId={buId} height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 3: Monthly Revenue (6x2) + Open vs Closed Tickets (6x2) */}
                    <BentoGridItem
                        size="6x2"
                        title="Monthly Revenue"
                        description="Area/Line chart for BU revenue trends"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <RevenueTrend buId={buId} height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x2"
                        title="Open vs Closed Tickets"
                        description="Ticket status comparison"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <OpenVsClosedTickets buId={buId} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 4: Churn Distribution (4x2) + Monthly Churn Rate (4x2) + Monthly Tickets Raised (4x2) */}
                    <BentoGridItem
                        size="4x2"
                        title="Churn Distribution"
                        description="Churned vs Active customers"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4 flex items-center justify-center">
                            <Suspense fallback={<ChartLoader />}>
                                <ChurnDistribution buId={buId} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="4x2"
                        title="Monthly Churn Rate Timeline"
                        description="Time series churn analysis"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <MonthlyChurnRate buId={buId} height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="4x2"
                        title="Monthly Tickets Raised"
                        description="Ticket volume trends"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <MonthlyTicketsRaised buId={buId} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 5: Geographic Count (6x3) + Channel Usage (6x3) */}
                    <BentoGridItem
                        size="6x3"
                        title="Geographic Count"
                        description="Map showing customers + revenue by region"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <RegionDistribution buId={buId} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x3"
                        title="Channel Usage"
                        description="Distribution of customer channels"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <ChannelUsage buId={buId} height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>
                </BentoGrid>
            </div>
        </div>
    );
});

Stage1BU.displayName = 'Stage1BU';
export default Stage1BU;
