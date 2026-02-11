import React, { lazy, Suspense } from 'react';
import { MoreHorizontal, BarChart3 } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { usePortfolioKPIs } from '@/hooks/usePortfolioKPIs';

// Lazy load heavy chart components
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const RevenueScatter = lazy(() => import('@/components/common/charts/RevenueScatter/RevenueScatter'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ChurnRisk = lazy(() => import('@/components/common/charts/ChurnRisk/ChurnRisk'));
const MoMGrowthChart = lazy(() => import('@/components/common/charts/MoMGrowthChart'));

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
 * Overall Portfolio - Aggregate Portfolio Analytics
 *
 * NEW FEATURE: Portfolio-level view without drill-down
 * - Shows aggregate KPIs and charts across all BUs
 * - No BU cards (removed - those are in Drill Down now)
 * - Read-only analytics view
 */

const OverallPortfolio: React.FC = React.memo(() => {
    const kpis = usePortfolioKPIs();

    return (
        <div className="pt-6 px-12 pb-8 animate-in fade-in duration-700">
            <div className="max-w-[2200px] mx-auto w-full space-y-4">

                {/* Header Section */}
                <div className="flex justify-between items-end border-b border-slate-200 pb-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase leading-none">
                            Overall Portfolio
                        </h1>
                        <p className="text-sm text-slate-500 font-medium">
                            Aggregate performance across all business units
                        </p>
                    </div>
                </div>

                {/* Top Level KPIs */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Bento Grid */}
                <div className="mt-6">
                    <BentoGrid>
                        {/* Row 1: Revenue Trend (6x2) + Placeholder (3x2) + Churn Risk (3x2) */}
                        <BentoGridItem size="6x2" title="Revenue Trend" description="Monthly Revenue over Time" showHeader>
                            <div className="flex flex-col h-full w-full">
                                <div className="flex justify-end mb-2">
                                    <select className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-2 py-1 text-slate-600 outline-none">
                                        <option>This Year</option>
                                        <option>Last Year</option>
                                    </select>
                                </div>
                                <div className="flex-1 w-full min-h-[180px]">
                                    <Suspense fallback={<ChartLoader />}>
                                        <RevenueTrend height="100%" />
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>

                        {/* MoM Growth Chart */}
                        <BentoGridItem size="3x2" noPadding>
                            <Suspense fallback={<ChartLoader />}>
                                <MoMGrowthChart />
                            </Suspense>
                        </BentoGridItem>

                        <BentoGridItem size="3x2" title="Churn Risk" showHeader>
                            <div className="flex flex-col h-full w-full">
                                <div className="flex justify-end mb-2">
                                    <MoreHorizontal className="text-slate-400 w-5 h-5 cursor-pointer" />
                                </div>
                                <div className="flex-1 w-full min-h-[180px]">
                                    <Suspense fallback={<ChartLoader />}>
                                        <ChurnRisk height="100%" />
                                    </Suspense>
                                </div>
                            </div>
                        </BentoGridItem>

                        {/* Row 2: Revenue vs Churn (6x3) + Region Distribution (6x3) */}
                        <BentoGridItem size="6x3" title="Revenue vs Churn Risk" description="Revenue (M) vs Churn Probability (%)" showHeader>
                            <div className="flex-1 w-full min-h-[350px]">
                                <Suspense fallback={<ChartLoader />}>
                                    <RevenueScatter height="100%" />
                                </Suspense>
                            </div>
                        </BentoGridItem>

                        <BentoGridItem size="6x3">
                            <div className="h-full w-full">
                                <Suspense fallback={<ChartLoader />}>
                                    <RegionDistribution />
                                </Suspense>
                            </div>
                        </BentoGridItem>
                    </BentoGrid>
                </div>
            </div>
        </div>
    );
});

OverallPortfolio.displayName = 'OverallPortfolio';

export default OverallPortfolio;
