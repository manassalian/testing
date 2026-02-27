import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';
import ChartInfoButton from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';
import { CHART_INFO } from '@/config/chartDescriptions';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { usePortfolioKPIs } from '@/hooks/usePortfolioKPIs';
import { RESPONSIVE_CONFIG, getResponsiveClasses } from '@/config/responsive.config';
import BentoGrid, { BentoGridItem } from '@/components/common/layout/BentoGrid/BentoGrid.v2';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

// Lazy load heavy chart components
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut/CaseStatusDonut'));
const OpenedVsResolvedTimeline = lazy(() => import('@/components/common/charts/OpenedVsResolvedTimeline/OpenedVsResolvedTimeline'));

// Simple loading placeholder for charts
import { ChartLoader } from '@/components/common';

/**
 * OverallPortfolio - Aggregate Portfolio Analytics
 *
 * NEW FEATURE: Portfolio-level view without drill-down
 * - Shows aggregate KPIs and charts across all BUs
 * - No BU cards (removed - those are in Drill Down now)
 * - Read-only analytics view
 */

const OverallPortfolio: React.FC = React.memo(() => {
    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const kpis = usePortfolioKPIs();

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        // Mark active tab as loaded immediately
        setLoadedTabs(prev => new Set(prev).add(activeTab));

        // Background load other tabs after 300ms delay
        const timer = setTimeout(() => {
            setLoadedTabs(new Set(['revenue', 'churn', 'support']));
        }, 300);

        return () => clearTimeout(timer);
    }, [activeTab]);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop}`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Header Section Removed - Moved to App Header */}

                {/* Date Range Filter */}
                <DateRangeFilter />

                <KPIGrid kpis={kpis} />

                {/* Dynamic Tab Navigation Segment */}
                <div className="relative">
                    <TabNavigation
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        tabs={[
                            { id: 'revenue', label: 'Revenue Metrics' },
                            { id: 'churn', label: 'Churn Risk Analysis' },
                            { id: 'support', label: 'Support Cases' }
                        ]}
                    />
                </div>

                <div className="mt-6">
                    {/* --- TAB 1: REVENUE METRICS --- */}
                    {/* ✅ OPTIMIZED PREFETCH: Load active tab first, background load others after 300ms */}
                    {loadedTabs.has('revenue') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
                            <BentoGrid gap="md">
                                {/* Row 1: Monthly Revenue (6x4) + Geographic Map (6x4) */}
                                <BentoGridItem
                                    size="6x3"
                                    title="Revenue Trend"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.revenueTrend} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RevenueTrend height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="6x3"
                                    title="Regional Distribution"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.regionDistribution} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                        </div>
                    )}

                    {/* --- TAB 2: CHURN RISK ANALYSIS --- */}
                    {loadedTabs.has('churn') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'churn' ? 'hidden' : ''}`}>
                            <BentoGrid gap="md">
                                {/* Row 1: Churn Distribution (4x4) + Monthly Churn Rate (8x4) */}
                                <BentoGridItem
                                    size="4x3" // Updated to 4x4
                                    title="Churn Distribution"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.churnDistribution} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChurnDistribution />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="8x3" // Updated to 8x4
                                    title="Monthly Churn Rate"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.monthlyChurnRate} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyChurnRate height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                        </div>
                    )}

                    {/* --- TAB 3: SUPPORT CASES --- */}
                    {loadedTabs.has('support') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'support' ? 'hidden' : ''}`}>
                            <BentoGrid gap="md">
                                {/* Row 1: Monthly Tickets (8x3) + Case Status (4x3) */}
                                <BentoGridItem
                                    size="8x3" // Updated to 8x3
                                    title="Monthly Tickets Raised"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.monthlyTicketsRaised} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyTicketsRaised />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="4x3" // Updated to 4x3
                                    title="Case Status"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.caseStatusDonut} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <CaseStatusDonut />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Opened vs Resolved (12x3) */}
                                <BentoGridItem
                                    size="12x3" // Updated to 12x3
                                    title="Opened vs Resolved Timeline"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.openedVsResolvedTimeline} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenedVsResolvedTimeline height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
});

OverallPortfolio.displayName = 'OverallPortfolio';

export default OverallPortfolio;
