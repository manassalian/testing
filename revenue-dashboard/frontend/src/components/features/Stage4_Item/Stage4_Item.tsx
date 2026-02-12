import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useItemKPIs } from '@/hooks/useItemKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

const ItemRevenueWaterfall = lazy(() => import('@/components/common/charts/ItemRevenueWaterfall'));
const CustomerRevenueHist = lazy(() => import('@/components/common/charts/CustomerRevenueHist'));
const ChurnRiskSegmentation = lazy(() => import('@/components/common/charts/ChurnRiskSegmentation'));
const TopCustomersTable = lazy(() => import('@/components/common/widgets/TopCustomersTable'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const CustomerChurnTimeline = lazy(() => import('@/components/common/charts/CustomerChurnTimeline'));
const RevenueVsTicketsScatter = lazy(() => import('@/components/common/charts/RevenueVsTicketsScatter'));
const SurvivalCurve = lazy(() => import('@/components/common/charts/SurvivalCurve'));
const ResolutionSLAGauge = lazy(() => import('@/components/common/charts/ResolutionSLAGauge'));
const TicketTimelineGantt = lazy(() => import('@/components/common/charts/TicketTimelineGantt'));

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
    const kpis = useItemKPIs(itemId);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>
                <KPIGrid kpis={kpis} />
                <div className="mt-6">
                    <BentoGrid>
                        <BentoGridItem size="6x2" title="Item Revenue Waterfall" showHeader>
                            <Suspense fallback={<ChartLoader />}><ItemRevenueWaterfall /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="3x2" title="Customer Revenue Distribution" showHeader>
                            <Suspense fallback={<ChartLoader />}><CustomerRevenueHist /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="3x2" title="Churn Risk Segmentation" showHeader>
                            <Suspense fallback={<ChartLoader />}><ChurnRiskSegmentation /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="12x3" title="Top Customers" description="Click to view customer details" showHeader>
                            <Suspense fallback={<ChartLoader />}><TopCustomersTable itemId={itemId} onCustomerClick={onCustomerSelect} /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="6x3" title="Geographic Heat Map" showHeader>
                            <Suspense fallback={<ChartLoader />}><RegionDistribution /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="6x3" title="Ticket Timeline" showHeader>
                            <div className="flex items-center justify-center h-full text-slate-400"><TicketTimelineGantt /></div>
                        </BentoGridItem>
                        <BentoGridItem size="3x3" title="Customer Churn Timeline" showHeader>
                            <Suspense fallback={<ChartLoader />}><CustomerChurnTimeline /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="3x3" title="Revenue vs Tickets" showHeader>
                            <Suspense fallback={<ChartLoader />}><RevenueVsTicketsScatter /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="3x3" title="Survival Curve" showHeader>
                            <Suspense fallback={<ChartLoader />}><SurvivalCurve /></Suspense>
                        </BentoGridItem>
                        <BentoGridItem size="3x3" title="Resolution SLA Compliance" showHeader>
                            <Suspense fallback={<ChartLoader />}><ResolutionSLAGauge /></Suspense>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage4Item.displayName = 'Stage4Item';
export default Stage4Item;
