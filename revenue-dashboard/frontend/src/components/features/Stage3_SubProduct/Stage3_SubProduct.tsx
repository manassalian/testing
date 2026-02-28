import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ChartInfoButton from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';
import { CHART_INFO } from '@/config/chartDescriptions';

import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useSubProductKPIs } from '@/hooks/useSubProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

// Lazy load chart components - Stage 3 (Sub-Product Level)
const ProductItemsList = lazy(() => import('@/components/common/charts/ProductItemsList/ProductItemsList'));
const ProductItemsByRevenue = lazy(() => import('@/components/common/charts/ProductItemsByRevenue/ProductItemsByRevenue'));
const SubProductRevenueTrendChart = lazy(() => import('@/components/common/charts/SubProductRevenueTrendChart'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));

import { ChartLoader } from '@/components/common';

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

    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const [itemSearch, setItemSearch] = useState('');
    const kpis = useSubProductKPIs(mainSubProductName);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (mainSubProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [mainSubProductName, activeTab]);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (mainSubProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [mainSubProductName, activeTab]);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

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
                            <BentoGrid>
                                {/* Row 1: Product Items List (6x3) + Product Items by Revenue (6x3) */}
                                <BentoGridItem
                                    size="6x3"
                                    title="Product Items"

                                    showHeader
                                    noPadding
                                    headerAction={
                                        <div className="relative w-48">
                                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                            <input
                                                type="text"
                                                placeholder="Search items..."
                                                value={itemSearch}
                                                onChange={(e) => setItemSearch(e.target.value)}
                                                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-sm"
                                            />
                                        </div>
                                    }
                                >
                                    <Suspense fallback={<ChartLoader />}>
                                        <ProductItemsList subProductName={mainSubProductName} onProductItemClick={(name) => updateScope('itemId', name)} searchQuery={itemSearch} />
                                    </Suspense>
                                </BentoGridItem>

                                <BentoGridItem size="6x3" title="Product Items by Revenue" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.productItemsByRevenue} />}>
                                    <div className="h-[580px] w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ProductItemsByRevenue subProductName={mainSubProductName} height="100%" onProductItemClick={(name) => updateScope('itemId', name)} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Sub-Product Revenue Trend (12x2) */}
                                <BentoGridItem size="12x2" title="Sub-Product Revenue Trend" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <SubProductRevenueTrendChart subProductName={mainSubProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 3: Geographic Distribution (12x3) */}
                                <BentoGridItem size="12x3" title="Regional Distribution" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.regionDistribution} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution productName={mainProductName} />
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
                                {/* Row 1: Monthly Churn Timeline (6x2) + Overall Churn Distribution (6x2) */}
                                <BentoGridItem size="6x2" title="Monthly Churn Rate" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.monthlyChurnRate} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyChurnRate productName={mainProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="6x2" title="Churn Distribution" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.churnDistribution} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChurnDistribution subProductName={mainSubProductName} />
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
                                <BentoGridItem size="6x2" title="Open vs Closed Tickets" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.openVsClosedTickets} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenVsClosedTickets productId={mainProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="6x2" title="Channel Usage" showHeader noPadding headerAction={<ChartInfoButton info={CHART_INFO.channelUsage} />}>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChannelUsage productName={mainProductName} height="100%" />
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

Stage3SubProduct.displayName = 'Stage3SubProduct';
export default Stage3SubProduct;
