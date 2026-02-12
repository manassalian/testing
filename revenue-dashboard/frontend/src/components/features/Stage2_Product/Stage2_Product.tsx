import React, { lazy, Suspense } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { useProductKPIs } from '@/hooks/useProductKPIs';

// Lazy load chart components
const SubProductsBarChart = lazy(() => import('@/components/common/widgets/SubProductsBarChart'));
const ProductRevenueTrend = lazy(() => import('@/components/common/charts/ProductRevenueTrend'));
const SubProductsByRevenue = lazy(() => import('@/components/common/charts/SubProductsByRevenue'));
const SubProductsByChurn = lazy(() => import('@/components/common/charts/SubProductsByChurn'));
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const TicketRootCauses = lazy(() => import('@/components/common/charts/TicketRootCauses'));
const TicketVolumeChart = lazy(() => import('@/components/common/charts/TicketVolumeChart'));
const ResolutionTimeBox = lazy(() => import('@/components/common/charts/ResolutionTimeBox'));
const CustomerLTVHistogram = lazy(() => import('@/components/common/charts/CustomerLTVHistogram'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50/50 rounded-xl">
        <div className="flex gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

/**
 * Stage2_Product - Product Deep Dive
 *
 * REFACTORED: Follows Stage1 pattern
 * - Clean composition
 * - All charts in common/charts/
 * - All hooks in hooks/
 */

interface Stage2ProductProps {
    productsInBU: any[];
    scope: any;
    subItems: any[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage2Product: React.FC<Stage2ProductProps> = React.memo(({ subItems, updateScope, productsInBU, scope }) => {
    const kpis = useProductKPIs();


    // Derive product name from scope.productId
    // Assuming productsInBU contains the current product metadata
    // scope.productId is the ID (e.g. 'prod-1'). We need the Name (e.g. 'Construction Cloud').
    // BUT wait, productsInBU is list of products in the BU.
    const currentProduct = productsInBU?.find(p => p.id === scope.productId);
    const mainProductName = currentProduct?.name;

    return (
        <div className="pt-4 px-12 pb-8 animate-in fade-in duration-700">
            <div className="max-w-[2200px] mx-auto w-full space-y-4">

                {/* KPI Cards */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Sub-Products (12x2) */}
                        <BentoGridItem size="12x2" title="Sub-Products in Product" description="Click to drill down" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <SubProductsBarChart subItems={subItems} onSubProductClick={(name) => updateScope('subProductId', name)} />
                            </Suspense>
                        </BentoGridItem>

                        {/* Row 2: Revenue Trend (4x2) + Sub by Revenue (4x2) + Sub by Churn (4x2) */}
                        <BentoGridItem size="4x2" title="Product Revenue Trend" description="Monthly revenue" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <ProductRevenueTrend mainProductName={mainProductName} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Sub-Products by Revenue" description="Top performers" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <SubProductsByRevenue mainProductName={mainProductName} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Sub-Products by Churn" description="Risk distribution" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <SubProductsByChurn mainProductName={mainProductName} />
                            </Suspense>
                        </BentoGridItem>

                        {/* Row 3: Regional (6x3) + Ticket Root Causes (6x3) */}
                        <BentoGridItem size="6x3" title="Regional Distribution" description="Countries using this product" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <RegionDistribution />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="6x3" title="Ticket Root Causes" description="Issue categories" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <TicketRootCauses />
                            </Suspense>
                        </BentoGridItem>

                        {/* Row 4: Ticket Volume (4x2) + Resolution Time (4x2) + LTV (4x2) */}
                        <BentoGridItem size="4x2" title="Ticket Volume by Sub-Product" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <TicketVolumeChart mainProductName={mainProductName} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Resolution Time Comparison" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <ResolutionTimeBox mainProductName={mainProductName} />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="4x2" title="Customer Lifetime Value" description="CLV distribution" showHeader>
                            <Suspense fallback={<ChartLoader />}>
                                <CustomerLTVHistogram />
                            </Suspense>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

Stage2Product.displayName = 'Stage2Product';
export default Stage2Product;
