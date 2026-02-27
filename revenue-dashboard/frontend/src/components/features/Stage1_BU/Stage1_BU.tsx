import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ChartInfoButton from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';
import { CHART_INFO } from '@/config/chartDescriptions';

import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useBUKPIs } from '@/hooks/useBUKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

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
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut/CaseStatusDonut'));
const OpenedVsResolvedTimeline = lazy(() => import('@/components/common/charts/OpenedVsResolvedTimeline/OpenedVsResolvedTimeline'));

import { ChartLoader } from '@/components/common';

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
    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const [productSearch, setProductSearch] = useState('');
    const kpis = useBUKPIs({ buId });

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (buId) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [buId, activeTab]);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (buId) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [buId, activeTab]);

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
                    {/* ✅ OPTIMIZED PREFETCH: Load active tab first, background load others after 300ms */}
                    {loadedTabs.has('revenue') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
                            <BentoGrid gap="md">
                                {/* Row 1: Top Products List (6x3) + Products by Revenue (6x3) */}
                                <BentoGridItem
                                    size="6x4"
                                    title="Top Products"

                                    showHeader
                                    noPadding
                                    headerAction={
                                        <div className="relative w-64">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input
                                                type="text"
                                                placeholder="Search products..."
                                                value={productSearch}
                                                onChange={(e) => setProductSearch(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-sm"
                                            />
                                        </div>
                                    }
                                >
                                    <Suspense fallback={<ChartLoader />}>
                                        <ProductsList buId={buId} onProductClick={(id) => updateScope('productId', id)} searchQuery={productSearch} />
                                    </Suspense>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="6x3"
                                    title="Products by Revenue"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.productsByRevenue} />}
                                >
                                    <div className="h-[580px] w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ProductsByRevenue buId={buId} height="100%" onProductClick={(id) => updateScope('productId', id)} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Geographic Count (6x4) + Monthly Revenue (6x3) */}
                                <BentoGridItem
                                    size="6x4"
                                    title="Regional Distribution"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.regionDistribution} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution buId={buId} />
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
                                            <RevenueTrend buId={buId} height="100%" />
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
                                {/* Row 1: Top Products by Churn Rate (12x3) */}
                                <BentoGridItem
                                    size="12x3"
                                    title="Products by Churn Risk"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.productsByChurnRisk} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ProductsByChurnRisk buId={buId} height="100%" />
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
                                            <ChurnDistribution buId={buId} />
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
                                            <MonthlyChurnRate buId={buId} height="100%" />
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
                                            <MonthlyTicketsRaised buId={buId} />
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
                                            <ChannelUsage buId={buId} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2+: Case Status (4x3) + Opened vs Resolved (8x3) */}
                                <BentoGridItem
                                    size="4x3"
                                    title="Case Status"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.caseStatusDonut} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <CaseStatusDonut buName={buId} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="8x3"
                                    title="Opened vs Resolved Timeline"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.openedVsResolvedTimeline} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenedVsResolvedTimeline buName={buId} height="100%" />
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

Stage1BU.displayName = 'Stage1BU';
export default Stage1BU;
