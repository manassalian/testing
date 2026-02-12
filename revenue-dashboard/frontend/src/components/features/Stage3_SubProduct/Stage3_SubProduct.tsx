import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useSubProductKPIs } from '@/hooks/useSubProductKPIs';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

// Lazy load chart components
const ProductItemsList = lazy(() => import('@/components/common/charts/ProductItemsList/ProductItemsList'));
const ProductItemsByRevenue = lazy(() => import('@/components/common/charts/ProductItemsByRevenue/ProductItemsByRevenue'));
const SubProductRevenueTrendChart = lazy(() => import('@/components/common/charts/SubProductRevenueTrendChart'));
const ItemsByRevenueChart = lazy(() => import('@/components/common/charts/ItemsByRevenueChart'));
const ItemsByRiskChart = lazy(() => import('@/components/common/charts/ItemsByRiskChart'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const ItemsPerformanceScatter = lazy(() => import('@/components/common/charts/ItemsPerformanceScatter'));
const TicketSeverityDonut = lazy(() => import('@/components/common/charts/TicketSeverityDonut'));
const TopCustomersBarChart = lazy(() => import('@/components/common/charts/TopCustomersBarChart'));
const TicketTrendsLine = lazy(() => import('@/components/common/charts/TicketTrendsLine'));
const ResolutionBySeverityChart = lazy(() => import('@/components/common/charts/ResolutionBySeverityChart'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50/50 rounded-xl">
        <div className="flex gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

import { SubProduct } from '@/hooks/useSubProducts';
import { ProductItem } from '@/hooks/useProductItems';

interface Stage3SubProductProps {
    subItems: SubProduct[];
    scope: { subProductId?: string | null };
    productItems: ProductItem[];
    enrichedItemMetrics: any[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage3SubProduct: React.FC<Stage3SubProductProps> = React.memo(({ productItems, updateScope, scope, subItems }) => {
    // scope.subProductId contains the sub-product name (from SubProductsList.id = subProductName)
    const mainSubProductName = scope.subProductId || undefined;

    const kpis = useSubProductKPIs(mainSubProductName);

    return (
        <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
            <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

                <KPIGrid kpis={kpis} />

                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Product Items List (6x3) + Product Items by Revenue (6x3) */}
                        <BentoGridItem size="6x3" title="Product Items" description="Interactive list with drill-down capability" showHeader noPadding>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductItemsList subProductName={mainSubProductName} onProductItemClick={(name) => updateScope('itemId', name)} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Top Product Items by Revenue" description="Bar chart showing product item revenue ranking" showHeader noPadding>
                            <div className="h-[580px] w-full p-4">
                                <Suspense fallback={<ChartLoader />}>
                                    <ProductItemsByRevenue subProductName={mainSubProductName} height="100%" onProductItemClick={(name) => updateScope('itemId', name)} />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Revenue Trend (4x2) + Items by Revenue (4x2) + Items by Risk (4x2) */}
                        <BentoGridItem size="4x2" title="Sub-Product Revenue Trend" showHeader>
                            <Suspense fallback={<ChartLoader />}><SubProductRevenueTrendChart subProductId={scope.subProductId || undefined} /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Product Items by Revenue" showHeader>
                            <Suspense fallback={<ChartLoader />}><ItemsByRevenueChart items={productItems} /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Product Items by Risk" showHeader>
                            <Suspense fallback={<ChartLoader />}><ItemsByRiskChart items={productItems} /></Suspense>
                        </BentoGridItem>

                        {/* Row 3: Geographic (6x3) + Performance Scatter (6x3) */}
                        <BentoGridItem size="6x3" title="Geographic Distribution" showHeader>
                            <Suspense fallback={<ChartLoader />}><RegionDistribution /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Product Items Performance" description="Revenue vs Churn Risk" showHeader>
                            <Suspense fallback={<ChartLoader />}><ItemsPerformanceScatter items={productItems} /></Suspense>
                        </BentoGridItem>

                        {/* Row 4: Severity (3x2) + Top Customers (3x2) + Ticket Trends (3x2) + Resolution (3x2) */}
                        <BentoGridItem size="3x2" title="Ticket Severity" showHeader>
                            <Suspense fallback={<ChartLoader />}><TicketSeverityDonut /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="3x2" title="Top Customers" showHeader>
                            <Suspense fallback={<ChartLoader />}><TopCustomersBarChart /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="3x2" title="Ticket Trends" showHeader>
                            <Suspense fallback={<ChartLoader />}><TicketTrendsLine /></Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="3x2" title="Resolution by Severity" showHeader>
                            <Suspense fallback={<ChartLoader />}><ResolutionBySeverityChart /></Suspense>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage3SubProduct.displayName = 'Stage3SubProduct';
export default Stage3SubProduct;
