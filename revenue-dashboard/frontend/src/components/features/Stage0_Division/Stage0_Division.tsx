import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ChartInfoButton from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';
import { CHART_INFO } from '@/config/chartDescriptions';

import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useDivisionKPIs } from '@/hooks/kpi/useDivisionKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

// Lazy load chart components
const BUsList = lazy(() => import('@/components/common/charts/BUsList/BUsList'));
const BUsByRevenue = lazy(() => import('@/components/common/charts/BUsByRevenue/BUsByRevenue'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ProductsByChurnRisk = lazy(() => import('@/components/common/charts/ProductsByChurnRisk/ProductsByChurnRisk'));
const BUsByChurnRate = lazy(() => import('@/components/common/charts/BUsByChurnRate/BUsByChurnRate'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut/CaseStatusDonut'));
const OpenedVsResolvedTimeline = lazy(() => import('@/components/common/charts/OpenedVsResolvedTimeline/OpenedVsResolvedTimeline'));
// const BacklogTrend = lazy(() => import('@/components/common/charts/BacklogTrend/BacklogTrend'));

import { ChartLoader } from '@/components/common';

/**
 * Stage0_Division - Division Dashboard
 *
 * Entry point after selecting a division:
 * - Shows 6 KPIs (Total Revenue, Average Revenue, Total Customers, Business Units, Total Products, Support Tickets)
 * - 3 Tabs (Revenue Metrics, Churn Risk Analysis, Support Cases)
 * - Revenue tab: Top BU list, BU revenue chart, Geographic distribution, Monthly revenue trend
 * - Churn tab: Products by churn risk, Churn distribution, Monthly churn rate timeline
 * - Support tab: Monthly tickets raised, Channel usage, Case status, Opened vs resolved
 */

interface Stage0DivisionProps {
    divisionName: string | null;
    onBUSelect: (buId: string) => void;
}

const Stage0Division: React.FC<Stage0DivisionProps> = React.memo(({ divisionName, onBUSelect }) => {
    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const kpis = useDivisionKPIs({ divisionName });

    // Smart prefetch: Load active tab first, then background load others after delay
    // Only run when divisionName changes, NOT on every activeTab change to avoid resetting the prefetch timer
    useEffect(() => {
        if (divisionName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [divisionName]);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop}`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* Top Level KPIs - Static Display */}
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
                    {loadedTabs.has('revenue') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
                            <BentoGrid gap="md">
                                {/* Row 1: Top Business Units List (8x4) + Business Units by Revenue (4x4) */}
                                <BentoGridItem
                                    size="6x4"
                                    title="Business Units"

                                    showHeader
                                    noPadding
                                >
                                    <Suspense fallback={<ChartLoader />}>
                                        <BUsList divisionName={divisionName} onBUSelect={onBUSelect} />
                                    </Suspense>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="6x3"
                                    title="Business Units by Revenue"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.busByRevenue} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <BUsByRevenue divisionName={divisionName} height="100%" onBUSelect={onBUSelect} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Geographic Distribution (6x4) + Monthly Revenue (6x3) */}
                                <BentoGridItem
                                    size="6x4"
                                    title="Regional Distribution"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.regionDistribution} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution divisionName={divisionName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="6x3"
                                    title="Revenue Trend"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.revenueTrend} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RevenueTrend divisionName={divisionName} height="100%" />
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
                                {/* Row 1: Business Units by Churn Rate (12x3) */}
                                <BentoGridItem
                                    size="12x3"
                                    title="Business Units by Churn Rate"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.busByChurnRate} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <BUsByChurnRate divisionName={divisionName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Churn Distribution (4x3) + Monthly Churn Rate (8x3) */}
                                <BentoGridItem
                                    size="4x3"
                                    title="Churn Distribution"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.churnDistribution} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChurnDistribution divisionName={divisionName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="8x3"
                                    title="Monthly Churn Rate"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.monthlyChurnRate} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyChurnRate divisionName={divisionName} height="100%" />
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
                                {/* Row 1: Monthly Tickets (8x3) + Channel Usage (4x3) */}
                                <BentoGridItem
                                    size="8x3"
                                    title="Monthly Tickets Raised"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.monthlyTicketsRaised} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyTicketsRaised divisionName={divisionName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="4x3"
                                    title="Channel Usage"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.channelUsage} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChannelUsage divisionName={divisionName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Case Status (6x3) + Opened vs Resolved (6x3) */}
                                <BentoGridItem
                                    size="6x3"
                                    title="Case Status"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.caseStatusDonut} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <CaseStatusDonut divisionName={divisionName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="6x3"
                                    title="Opened vs Resolved Timeline"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.openedVsResolvedTimeline} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenedVsResolvedTimeline divisionName={divisionName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                                 {/* Row 3: Backlog Trend (12x3) */}
                                {/* <BentoGridItem
                                    size="12x3"
                                    title="Support Ticket Backlog Trend"

                                    showHeader
                                    noPadding
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <BacklogTrend divisionName={divisionName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem> */}
                            </BentoGrid>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
});

Stage0Division.displayName = 'Stage0Division';

export default Stage0Division;
