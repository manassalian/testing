import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ChartInfoButton from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';
import { CHART_INFO } from '@/config/chartDescriptions';

import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useProductKPIs } from '@/hooks/useProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

// Lazy load chart components (aligned with PRD 5.3)
const ProductItemsList = lazy(() => import('@/components/common/charts/ProductItemsList/ProductItemsList'));
const ProductItemsByRevenue = lazy(() => import('@/components/common/charts/ProductItemsByRevenue/ProductItemsByRevenue'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ProductItemsByChurnRisk = lazy(() => import('@/components/common/charts/ProductItemsByChurnRisk/ProductItemsByChurnRisk'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut/CaseStatusDonut'));
const OpenedVsResolvedTimeline = lazy(() => import('@/components/common/charts/OpenedVsResolvedTimeline/OpenedVsResolvedTimeline'));

import { ChartLoader } from '@/components/common';

/**
 * Stage2_Product - Product Deep Dive
 *
 * PRD 5.3: Product Dashboard
 * - 5 KPIs (Total Revenue, Avg Revenue, Ticket Resolution %, Churn Rate, Total Support Tickets)
 * - 7 Charts as per PRD specification
 */

import { Product } from '@/hooks/useProductsInBU';
import { SubProduct } from '@/hooks/useSubProducts';
import MonthlyTicketsRaised from '@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised';

interface Stage2ProductProps {
    productsInBU: Product[];
    scope: { productId?: string | null };
    subItems: SubProduct[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage2Product: React.FC<Stage2ProductProps> = React.memo(({ subItems, updateScope, productsInBU, scope }) => {
    // scope.productId contains the product name (from ProductsList.id = productName)
    const mainProductName = scope.productId || undefined;

    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const [itemSearch, setItemSearch] = useState('');
    const kpis = useProductKPIs(mainProductName);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (mainProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [mainProductName, activeTab]);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (mainProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [mainProductName, activeTab]);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* KPI Cards */}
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
                            <BentoGrid>
                                {/* Row 1: Product Items List (6x4) + Product Items By Revenue (6x3) */}
                                <BentoGridItem
                                    size="6x4"
                                    title="Product Items List"

                                    showHeader
                                    noPadding
                                    headerAction={
                                        <div className="relative w-64">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input
                                                type="text"
                                                placeholder="Search items..."
                                                value={itemSearch}
                                                onChange={(e) => setItemSearch(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-sm"
                                            />
                                        </div>
                                    }
                                >
                                    <Suspense fallback={<ChartLoader />}>
                                        <ProductItemsList productName={mainProductName} onProductItemClick={(id: string) => updateScope('itemId', id)} searchQuery={itemSearch} />
                                    </Suspense>
                                </BentoGridItem>

                                <BentoGridItem size="6x3" title="Product Items by Revenue" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.productItemsByRevenue} />}>
                                    <div className="h-[580px] w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ProductItemsByRevenue productName={mainProductName} height="100%" onProductItemClick={(id: string) => updateScope('itemId', id)} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Geographic Revenue + Churn (6x4) + Monthly Revenue (6x3) */}
                                <BentoGridItem size="6x4" title="Regional Distribution" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.regionDistribution} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution buId={null} productName={mainProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="6x3" title="Revenue Trend" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.revenueTrend} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RevenueTrend productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                    </div>
                    )}

                    {/* --- TAB 2: CHURN RISK ANALYSIS --- */}
                    {loadedTabs.has('churn') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'churn' ? 'hidden' : ''}`}>
                            <BentoGrid>
                                <BentoGridItem
                                    size="12x3"
                                    title="Product Items by Churn Risk"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.productItemsByChurnRisk} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ProductItemsByChurnRisk productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                                {/* Row 1: Monthly Churn Timeline (8x3) + Overall Churn Distribution (4x3) */}
                                <BentoGridItem size="8x3" title="Monthly Churn Rate" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.monthlyChurnRate} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyChurnRate buId={null} productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="4x3" title="Churn Distribution" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.churnDistribution} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChurnDistribution productName={mainProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                    </div>
                    )}

                    {/* --- TAB 3: SUPPORT CASES --- */}
                    {loadedTabs.has('support') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'support' ? 'hidden' : ''}`}>
                            <BentoGrid>
                                <BentoGridItem
                                    size="6x3"
                                    title="Opened vs Resolved Timeline"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.openedVsResolvedTimeline} />}
                                >
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenedVsResolvedTimeline productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="3x3" title="Channel Usage" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.channelUsage} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChannelUsage buId={null} productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem
                                    size="3x3"
                                    title="Case Status"

                                    showHeader
                                    noPadding
                                    headerAction={<ChartInfoButton info={CHART_INFO.caseStatusDonut} />}
                                >
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <CaseStatusDonut productName={mainProductName} />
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

Stage2Product.displayName = 'Stage2Product';
export default Stage2Product;
