import React, { lazy, Suspense } from 'react';
import { BarChart3 } from 'lucide-react';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { usePortfolioKPIs } from '@/hooks/usePortfolioKPIs';
import { RESPONSIVE_CONFIG, getResponsiveClasses } from '@/config/responsive.config';
import BentoGrid, { BentoGridItem } from '@/components/common/layout/BentoGrid/BentoGrid.v2';

// Lazy load heavy chart components
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ChurnRisk = lazy(() => import('@/components/common/charts/ChurnRisk/ChurnRisk'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));

// Simple loading placeholder for charts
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
 * Overall Portfolio - Aggregate Portfolio Analytics
 *
 * NEW FEATURE: Portfolio-level view without drill-down
 * - Shows aggregate KPIs and charts across all BUs
 * - No BU cards (removed - those are in Drill Down now)
 * - Read-only analytics view
 */

const OverallPortfolio: React.FC = React.memo(() => {
    const kpis = usePortfolioKPIs();

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop}`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Header Section */}
                <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-200 ${RESPONSIVE_CONFIG.header.padding.mobile} ${RESPONSIVE_CONFIG.header.padding.desktop} ${RESPONSIVE_CONFIG.header.gap.mobile} ${RESPONSIVE_CONFIG.header.gap.desktop}`}>
                    <div className={`${RESPONSIVE_CONFIG.header.spacing.mobile} ${RESPONSIVE_CONFIG.header.spacing.desktop}`}>
                        <h1 className={`${RESPONSIVE_CONFIG.header.title.size} ${RESPONSIVE_CONFIG.header.title.weight} text-slate-800 tracking-tight`}>
                            Overall Portfolio
                        </h1>
                        <p className={`${RESPONSIVE_CONFIG.header.description.size} ${RESPONSIVE_CONFIG.header.description.weight} text-slate-500`}>
                            Aggregate performance across all business units
                        </p>
                    </div>
                </div>

                {/* Top Level KPIs - Static Display */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Charts - Bento Grid Layout */}
                <BentoGrid gap="md">
                    {/* Row 1: Revenue - Full Width (12x2 = 100% × 300px) */}
                    <BentoGridItem
                        size="12x2"
                        title="Monthly Revenue"
                        description="Area chart showing revenue trends"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <RevenueTrend height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 2: Three Charts (4x2 each = 33% × 300px) */}
                    <BentoGridItem
                        size="4x2"
                        title="Overall Churn Distribution"
                        description="Pie chart showing churn breakdown"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4 flex items-center justify-center">
                            <Suspense fallback={<ChartLoader />}>
                                <ChurnRisk height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="4x2"
                        title="Monthly Churn Rate"
                        description="Line chart of churn trends"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <MonthlyChurnRate height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="4x2"
                        title="Monthly Tickets Raised"
                        description="Bar chart of support volume"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <MonthlyTicketsRaised height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 3: Geographic Map & Open vs Closed Tickets (6x3 each = 50% × 450px) */}
                    <BentoGridItem
                        size="6x3"
                        title="Geographic Customer & Revenue Count"
                        description="Map showing regional distribution"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <RegionDistribution />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x3"
                        title="Open vs Closed Tickets"
                        description="Bar chart comparing ticket status"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <OpenVsClosedTickets height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>
                </BentoGrid>
            </div>
        </div>
    );
});

OverallPortfolio.displayName = 'OverallPortfolio';

export default OverallPortfolio;
