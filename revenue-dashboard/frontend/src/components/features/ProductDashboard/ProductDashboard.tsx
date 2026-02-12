import React, { lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useProductKPIs } from '@/hooks/useProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import BentoGrid, { BentoGridItem } from '@/components/common/layout/BentoGrid/BentoGrid.v2';

// Lazy load heavy chart components
const SubProductsByRevenue = lazy(() => import('@/components/common/charts/SubProductsByRevenue/SubProductsByRevenue'));
const SubProductsByChurnRisk = lazy(() => import('@/components/common/charts/SubProductsByChurnRisk/SubProductsByChurnRisk'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const ChannelUsage = lazy(() => import('@/components/common/charts/ChannelUsage/ChannelUsage'));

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
 * ProductDashboard - Product-level Deep Dive
 *
 * Shows detailed analytics for a specific product including:
 * - Product KPIs
 * - SubProducts list and churn risk
 * - Revenue trends
 * - Support tickets
 * - Geographic distribution
 * - Channel usage
 */

const ProductDashboard: React.FC = React.memo(() => {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();
    const kpis = useProductKPIs(productId);

    const handleSubProductClick = (subProductId: string) => {
        // TODO: Navigate to SubProduct dashboard
        console.log('Navigate to SubProduct:', subProductId);
        // navigate(`/subproduct/${subProductId}`);
    };

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop}`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                {/* Header Section */}
                <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-200 ${RESPONSIVE_CONFIG.header.padding.mobile} ${RESPONSIVE_CONFIG.header.padding.desktop} ${RESPONSIVE_CONFIG.header.gap.mobile} ${RESPONSIVE_CONFIG.header.gap.desktop}`}>
                    <div className={`${RESPONSIVE_CONFIG.header.spacing.mobile} ${RESPONSIVE_CONFIG.header.spacing.desktop}`}>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <Package size={24} className="text-indigo-700" />
                            </div>
                            <div>
                                <h1 className={`${RESPONSIVE_CONFIG.header.title.size} ${RESPONSIVE_CONFIG.header.title.weight} text-slate-800 tracking-tight`}>
                                    Product Dashboard
                                </h1>
                                <p className={`${RESPONSIVE_CONFIG.header.description.size} ${RESPONSIVE_CONFIG.header.description.weight} text-slate-500`}>
                                    Deep dive analytics for product performance
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top Level KPIs - Static Display */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Charts - Bento Grid Layout */}
                <BentoGrid gap="md">
                    {/* Row 1: SubProducts By Revenue & SubProducts By Churn Risk (6x3 each = 50% × 450px) */}
                    <BentoGridItem
                        size="6x3"
                        title="SubProducts By Revenue"
                        description="Revenue-ranked subproduct bar chart"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <SubProductsByRevenue height="100%" onSubProductClick={handleSubProductClick} />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x3"
                        title="SubProducts By Churn Risk"
                        description="Risk-ranked subproduct view"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <SubProductsByChurnRisk height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 2: Monthly Revenue (6x2) + Monthly Churn Timeline (6x2) */}
                    <BentoGridItem
                        size="6x2"
                        title="Monthly Revenue"
                        description="Revenue trends for this product"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <RevenueTrend height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="6x2"
                        title="Monthly Churn Timeline"
                        description="Churn trends over time"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <MonthlyChurnRate height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    {/* Row 3: Three Charts (4x2 each = 33% × 300px) */}
                    <BentoGridItem
                        size="4x2"
                        title="Open vs Closed Tickets"
                        description="Ticket status breakdown"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <OpenVsClosedTickets height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>

                    <BentoGridItem
                        size="4x2"
                        title="Geographic Revenue + Churn"
                        description="Regional performance with churn overlay"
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
                        size="4x2"
                        title="Channel Usage"
                        description="Channel distribution for this product"
                        showHeader
                        noPadding
                    >
                        <div className="h-full w-full p-4">
                            <Suspense fallback={<ChartLoader />}>
                                <ChannelUsage height="100%" />
                            </Suspense>
                        </div>
                    </BentoGridItem>
                </BentoGrid>
            </div>
        </div>
    );
});

ProductDashboard.displayName = 'ProductDashboard';

export default ProductDashboard;
