import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useItemKPIs } from '@/hooks/useItemKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';

/**
 * Stage 4 - Product Item Level
 *
 * Option B: 7 Graphs (Balanced Layout)
 * - Most granular level showing customer-specific insights
 * - All charts filtered by product item with date range support
 */

// Lazy load chart components
const TopCustomersTable = lazy(() => import('@/components/common/widgets/TopCustomersTable'));
const TopCustomersByRevenue = lazy(() => import('@/components/common/charts/TopCustomersByRevenue/TopCustomersByRevenue'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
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

import { CustomerData } from '@/hooks/useTopCustomers';

interface Stage4ItemProps {
    itemId: string | null | undefined;
    onCustomerSelect: (customer: CustomerData) => void;
}

const Stage4Item: React.FC<Stage4ItemProps> = React.memo(({ itemId, onCustomerSelect }) => {
    // itemId contains the product item name
    const itemProductName = itemId || undefined;

    console.log('[Stage4Item] 🎯 Rendered with itemId:', itemId, '→ itemProductName:', itemProductName);

    const kpis = useItemKPIs(itemId);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* KPI Cards */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid - Option B: 7 Graphs */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Top Risk Customers (6x3) + Top Customers by Revenue (6x3) */}
                        <BentoGridItem size="6x3" title="Top Risk Customers" description="Customers at highest churn risk" showHeader noPadding>
                            <Suspense fallback={<ChartLoader />}>
                                <TopCustomersTable itemId={itemId} onCustomerClick={onCustomerSelect} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Top Customers by Revenue" description="Highest revenue contributors" showHeader noPadding>
                            <div className="h-[580px] w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <TopCustomersByRevenue itemProductName={itemProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Monthly Revenue Trend (4x2) + Monthly Churn Timeline (4x2) + Overall Churn Distribution (4x2) */}
                        <BentoGridItem size="4x2" title="Monthly Revenue Trend" description="Revenue trends for this product item" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <RevenueTrend itemProductName={itemProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Monthly Churn Timeline" description="Churn trends over time" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <MonthlyChurnRate itemProductName={itemProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Overall Churn Distribution" description="Cumulative churn status distribution" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChurnDistribution productItemName={itemProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 3: Monthly Ticket Volume (4x2) + Geographic (4x2) + Channel Usage (4x2) */}
                        <BentoGridItem size="4x2" title="Monthly Ticket Volume" description="Support tickets over time" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <OpenVsClosedTickets itemProductName={itemProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Geographic Distribution" description="Regional usage of this item" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <RegionDistribution itemProductName={itemProductName} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Channel Usage" description="Support channels for this item" showHeader noPadding>
                            <div className="h-full w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChannelUsage itemProductName={itemProductName} height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage4Item.displayName = 'Stage4Item';
export default Stage4Item;
