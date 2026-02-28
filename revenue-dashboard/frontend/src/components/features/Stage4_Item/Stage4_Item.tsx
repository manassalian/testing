import React, { lazy, Suspense, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useItemKPIs } from '@/hooks/useItemKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';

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
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));
const ChurnDistribution = lazy(() => import('@/components/common/charts/ChurnDistribution/ChurnDistribution'));
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut/CaseStatusDonut'));
const OpenedVsResolvedTimeline = lazy(() => import('@/components/common/charts/OpenedVsResolvedTimeline/OpenedVsResolvedTimeline'));
const RiskBucketChart = lazy(() => import('@/components/common/charts/RiskBucketChart/RiskBucketChart'));

import { ChartLoader } from '@/components/common';

import { CustomerData } from '@/hooks/useTopCustomers';

interface Stage4ItemProps {
    itemId: string | null | undefined;
    bu?: string | null;
    product?: string | null;
    onCustomerSelect: (customer: CustomerData) => void;
}

const Stage4Item: React.FC<Stage4ItemProps> = React.memo(({ itemId, bu, product, onCustomerSelect }) => {
    // itemId contains the product item name
    const itemProductName = itemId || undefined;
    const navigate = useNavigate();

    console.log('[Stage4Item] 🎯 Rendered with itemId:', itemId, '→ itemProductName:', itemProductName);
    console.log('[Stage4Item] 📍 Drill-down context: bu=', bu, 'product=', product);

    const [activeTab, setActiveTab] = useState('revenue');
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue'])); // Load active tab immediately
    const kpis = useItemKPIs(itemId);

    // Create drill-down callback to navigate to customer detail view
    const handleCustomerSelect = useCallback((customerId: string) => {
        console.log('[Stage4Item] 🔗 Drilling down to customer:', customerId, 'with drill-down:', { bu, product, productItem: itemProductName });

        // Navigate to customer detail view with all drill-down context as query params
        let url = `/customer-intelligence/detail/${customerId}`;
        const params = new URLSearchParams();
        if (bu) params.append('bu', bu);
        if (product) params.append('product', product);
        if (itemProductName) params.append('productItem', itemProductName);

        const queryString = params.toString();
        if (queryString) {
            url += `?${queryString}`;
        }
        navigate(url);
    }, [bu, product, itemProductName, navigate]);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (itemProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [itemProductName, activeTab]);

    // Smart prefetch: Load active tab first, then background load others after delay
    useEffect(() => {
        if (itemProductName) {
            // Mark active tab as loaded immediately
            setLoadedTabs(prev => new Set(prev).add(activeTab));

            // Background load other tabs after 300ms delay
            const timer = setTimeout(() => {
                setLoadedTabs(new Set(['revenue', 'churn', 'support']));
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [itemProductName, activeTab]);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Date Range Filter */}
                <DateRangeFilter />

                {/* KPI Cards */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid - Option B: 7 Graphs */}
                {/* Dynamic Tab Navigation Segment */}
                <TabNavigation
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    tabs={[
                        { id: 'revenue', label: 'Revenue Metrics' },
                        { id: 'churn', label: 'Churn Risk Analysis' },
                        { id: 'support', label: 'Support Cases' }
                    ]}
                />

                <div className="mt-6">
                    {/* --- TAB 1: REVENUE METRICS --- */}
                    {/* ✅ OPTIMIZED PREFETCH: Load active tab first, background load others after 300ms */}
                    {loadedTabs.has('revenue') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
                    {/* ✅ OPTIMIZED PREFETCH: Load active tab first, background load others after 300ms */}
                    {loadedTabs.has('revenue') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
                            <BentoGrid>
                                {/* Row 1: Top Risk Customers (6x3) + Top Customers by Revenue (6x3) */}
                                <BentoGridItem size="6x3" title="Top Risk Customers" description="Customers at highest churn risk" showHeader noPadding>
                                    <Suspense fallback={<ChartLoader />}>
                                        <TopCustomersTable itemProductName={itemProductName} onCustomerSelect={handleCustomerSelect} />
                                    </Suspense>
                                </BentoGridItem>

                                <BentoGridItem size="6x3" title="Top Customers by Revenue" description="Highest revenue contributors" showHeader noPadding>
                                    <div className="h-[580px] w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <TopCustomersByRevenue itemProductName={itemProductName} height="100%" onCustomerSelect={handleCustomerSelect} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Monthly Revenue Trend (6x3) + Geographic Distribution (6x3) */}
                                <BentoGridItem size="6x3" title="Monthly Revenue Trend" description="Revenue trends for this product item" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RevenueTrend itemProductName={itemProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="6x3" title="Geographic Distribution" description="Regional usage of this item" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RegionDistribution itemProductName={itemProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                        </div>
                    )}

                    {/* --- TAB 2: CHURN RISK ANALYSIS --- */}
                    {loadedTabs.has('churn') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'churn' ? 'hidden' : ''}`}>
                    {loadedTabs.has('churn') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'churn' ? 'hidden' : ''}`}>
                            <BentoGrid>
                                {/* Row 1: Monthly Churn Timeline (8x3) + Overall Churn Distribution (4x3) */}
                                <BentoGridItem size="8x3" title="Monthly Churn Timeline" description="Churn trends over time" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyChurnRate itemProductName={itemProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="4x3" title="Overall Churn Distribution" description="Cumulative churn status distribution" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChurnDistribution productItemName={itemProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                                <BentoGridItem size="6x3" title="Customer Risk Distribution" description="Current risk status" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <RiskBucketChart itemProductName={itemProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>
                            </BentoGrid>
                        </div>
                    )}

                    {/* --- TAB 3: SUPPORT CASES --- */}
                    {loadedTabs.has('support') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'support' ? 'hidden' : ''}`}>
                    {loadedTabs.has('support') && (
                        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'support' ? 'hidden' : ''}`}>
                            <BentoGrid>
                                {/* Row 1: Monthly Ticket Volume (8x3) + Channel Usage (4x3) */}
                                <BentoGridItem size="8x3" title="Monthly Tickets Raised" description="Ticket volume trends for this product item" showHeader noPadding>
                                <BentoGridItem size="8x3" title="Monthly Tickets Raised" description="Ticket volume trends for this product item" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <MonthlyTicketsRaised itemProductName={itemProductName} />
                                            <MonthlyTicketsRaised itemProductName={itemProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="4x3" title="Channel Usage" description="Support channels for this item" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <ChannelUsage itemProductName={itemProductName} height="100%" />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                {/* Row 2: Case Status (3x3) + Opened vs Resolved (6x3) + Risk Distribution (3x3) */}
                                <BentoGridItem size="4x3" title="Case Status Distribution" description="Overall breakdown of all case statuses" showHeader noPadding>
                                    <div className="h-full w-full p-4 flex items-center justify-center">
                                        <Suspense fallback={<ChartLoader />}>
                                            <CaseStatusDonut itemProductName={itemProductName} />
                                        </Suspense>
                                    </div>
                                </BentoGridItem>

                                <BentoGridItem size="8x3" title="Opened vs Resolved Cases by Month" description="Timeline showing monthly trends of opened and resolved support cases" showHeader noPadding>
                                    <div className="h-full w-full p-4">
                                        <Suspense fallback={<ChartLoader />}>
                                            <OpenedVsResolvedTimeline itemProductName={itemProductName} height="100%" />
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

Stage4Item.displayName = 'Stage4Item';
export default Stage4Item;