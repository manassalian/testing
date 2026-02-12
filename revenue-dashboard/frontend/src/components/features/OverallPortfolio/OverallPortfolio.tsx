import React, { lazy, Suspense } from 'react';
import { BarChart3 } from 'lucide-react';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { usePortfolioKPIs } from '@/hooks/usePortfolioKPIs';

// Lazy load heavy chart components
const RegionDistribution = lazy(() => import('@/components/common/charts/RegionDistribution/RegionDistribution'));
const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ChurnRisk = lazy(() => import('@/components/common/charts/ChurnRisk/ChurnRisk'));
const OpenVsClosedTickets = lazy(() => import('@/components/common/charts/OpenVsClosedTickets/OpenVsClosedTickets'));
const MonthlyChurnRate = lazy(() => import('@/components/common/charts/MonthlyChurnRate/MonthlyChurnRate'));
const MonthlyTicketsRaised = lazy(() => import('@/components/common/charts/MonthlyTicketsRaised/MonthlyTicketsRaised'));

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
        <div className="min-h-screen bg-slate-50 py-8 px-6">
            <div className="max-w-[2000px] mx-auto w-full space-y-8">

                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-200 pb-5 gap-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
                            Overall Portfolio
                        </h1>
                        <p className="text-sm sm:text-base text-slate-500 font-medium">
                            Aggregate performance across all business units
                        </p>
                    </div>
                </div>

                {/* Top Level KPIs - Static Display */}
                <KPIGrid kpis={kpis} />

                {/* Analytics Charts Grid - Responsive Layout */}
                <div className="space-y-6">
                    {/* Row 1: Revenue - Full Width */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[500px] lg:min-h-[550px]">
                        <div className="border-b border-slate-100 pb-4 mb-5">
                            <h3 className="text-lg font-bold text-slate-800">Monthly Revenue</h3>
                            <p className="text-sm text-slate-500 mt-1">Area chart showing revenue trends</p>
                        </div>
                        <div className="h-[410px] lg:h-[470px]">
                            <Suspense fallback={<ChartLoader />}>
                                <RevenueTrend height="100%" />
                            </Suspense>
                        </div>
                    </div>

                    {/* Row 2: Three Charts - Stack on Mobile, Side-by-side on Desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[500px] lg:min-h-[550px]">
                            <div className="border-b border-slate-100 pb-4 mb-5">
                                <h3 className="text-lg font-bold text-slate-800">Overall Churn Distribution</h3>
                                <p className="text-sm text-slate-500 mt-1">Pie chart showing churn breakdown</p>
                            </div>
                            <div className="h-[410px] lg:h-[470px] flex items-center justify-center">
                                <Suspense fallback={<ChartLoader />}>
                                    <ChurnRisk height="100%" />
                                </Suspense>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[500px] lg:min-h-[550px]">
                            <div className="border-b border-slate-100 pb-4 mb-5">
                                <h3 className="text-lg font-bold text-slate-800">Monthly Churn Rate</h3>
                                <p className="text-sm text-slate-500 mt-1">Line chart of churn trends</p>
                            </div>
                            <div className="h-[410px] lg:h-[470px]">
                                <Suspense fallback={<ChartLoader />}>
                                    <MonthlyChurnRate height="100%" />
                                </Suspense>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[500px] lg:min-h-[550px]">
                            <div className="border-b border-slate-100 pb-4 mb-5">
                                <h3 className="text-lg font-bold text-slate-800">Monthly Tickets Raised</h3>
                                <p className="text-sm text-slate-500 mt-1">Bar chart of support volume</p>
                            </div>
                            <div className="h-[410px] lg:h-[470px]">
                                <Suspense fallback={<ChartLoader />}>
                                    <MonthlyTicketsRaised height="100%" />
                                </Suspense>
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Geographic Map & Open vs Closed Tickets - Side by Side */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[550px] lg:min-h-[600px]">
                            <div className="border-b border-slate-100 pb-4 mb-5">
                                <h3 className="text-lg font-bold text-slate-800">Geographic Customer & Revenue Count</h3>
                                <p className="text-sm text-slate-500 mt-1">Map showing regional distribution</p>
                            </div>
                            <div className="h-[460px] lg:h-[520px]">
                                <Suspense fallback={<ChartLoader />}>
                                    <RegionDistribution />
                                </Suspense>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[550px] lg:min-h-[600px]">
                            <div className="border-b border-slate-100 pb-4 mb-5">
                                <h3 className="text-lg font-bold text-slate-800">Open vs Closed Tickets</h3>
                                <p className="text-sm text-slate-500 mt-1">Bar chart comparing ticket status</p>
                            </div>
                            <div className="h-[460px] lg:h-[520px]">
                                <Suspense fallback={<ChartLoader />}>
                                    <OpenVsClosedTickets height="100%" />
                                </Suspense>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

OverallPortfolio.displayName = 'OverallPortfolio';

export default OverallPortfolio;
