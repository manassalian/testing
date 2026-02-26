import React, { lazy, Suspense, useState, useEffect, useMemo } from 'react';
import { ArrowLeft, DollarSign, TrendingUp, AlertCircle, Activity, Zap, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { KPILoader } from '@/components/common/loaders';
import { useCustomerMonthlyRevenue, useCustomerChurnPredictions, useCustomerCaseStatusDistribution, useCustomerOpenCasesTimeline, useCustomerResolvedCasesTimeline } from '@/hooks/useCustomerDetail';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';
import { ChartLoader } from '@/components/common';
import { formatRevenue } from '@/utils/formatters';

// Lazy load customer chart components
const CustomerRevenueChart = lazy(() => import('@/components/common/charts/CustomerRevenueChart'));
const CustomerChurnRisk = lazy(() => import('@/components/common/charts/CustomerChurnRisk'));
const CustomerSupportCases = lazy(() => import('@/components/common/charts/CustomerSupportCases'));
const CaseStatusDonut = lazy(() => import('@/components/common/charts/CaseStatusDonut'));

// Import CaseStatusDistributionChart (not lazy - simple component)
import CaseStatusDistributionChart from './CaseStatusDistributionChart';

/**
 * Customer Detail View - Stage 5 Customer Inspector
 *
 * Displays customer-level analysis with:
 * - Monthly revenue trend
 * - Churn probability by product item (table + chart)
 * - Support case metrics
 */

interface CustomerDetailViewProps {
  customerId: string | null;
  productItem?: string | null;
}

const CHART_COLORS = {
  // Professional brand palette (matching Stage2_Product & Stage1_BU)
  primary: '#03045e',           // brand-900 (Dark navy blue)
  primaryLight: '#023e8a',      // brand-800
  secondary: '#0077b6',         // brand-700
  tertiary: '#0096c7',          // brand-600
  accent: '#00b4d8',            // brand-500
  accentLight: '#48cae4',       // brand-400

  gridColor: '#cbd5e1',         // Light gray for grid lines
  gridStroke: '#e2e8f0',        // Dashed grid stroke
  axisColor: '#64748b',         // Slate gray for axes
  axisStroke: '#cbd5e1',        // Axis line stroke

  // Status colors using brand palette (matching CaseStatusDonut)
  statusOpen: '#03045e',        // brand-900 for Open
  statusResolved: '#0096c7',    // brand-600 for Resolved
  statusClosed: '#00b4d8',      // brand-500 for Closed
  statusCancelled: '#48cae4',   // brand-400 for Cancelled
  statusPending: '#90e0ef',     // brand-300 for Pending

  // Pie chart colors (brand gradient)
  colors: ['#03045e', '#023e8a', '#0077b6', '#0096c7', '#00b4d8', '#48cae4', '#90e0ef', '#ade8f4']
};

export const CustomerDetailView: React.FC<CustomerDetailViewProps> = ({ customerId, productItem: initialProductItem }) => {
  const navigate = useNavigate();

  console.log('[CustomerDetailView] customerId from props:', customerId);
  console.log('[CustomerDetailView] productItem from props:', initialProductItem);

  // Error state when customerId is not provided
  if (!customerId) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4 p-8 bg-slate-50">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={20} />
          Go Back
        </button>
        <h2 className="text-xl font-semibold text-amber-600">Customer not found</h2>
        <p className="text-gray-500 text-center">Unable to load customer details. Please navigate back and try again.</p>
      </div>
    );
  }

  // Get date range from store to pass to hooks
  const dateRange = useDateRangeStore(state => state.dateRange);

  const [activeTab, setActiveTab] = useState('revenue');
  const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['revenue']));

  // Filter states for drill-down
  const [buFilter, setBUFilter] = useState<string | null>(null);
  const [productFilter, setProductFilter] = useState<string | null>(null);
  const [productItemFilter, setProductItemFilter] = useState<string | null>(initialProductItem || null);

  // Fetch customer data with date range and drill-down filters
  const { data: monthlyRevenueData, isLoading: isLoadingRevenue } = useCustomerMonthlyRevenue(
    customerId,
    dateRange.startMonth,
    dateRange.endMonth,
    null,
    null,
    productItemFilter
  );
  const { data: churnData, isLoading: isLoadingChurn } = useCustomerChurnPredictions(
    customerId,
    null,
    null,
    productItemFilter
  );

  // Extract customer_name from monthly revenue data for case queries
  // ✅ ONLY extract after monthlyRevenueData has loaded to ensure customerName is populated
  const customerName = (isLoadingRevenue === false && monthlyRevenueData?.data?.[0]?.customer_name)
    ? monthlyRevenueData.data[0].customer_name
    : '';

  // ✅ ONLY fetch support case data when customerName is populated (after monthlyRevenueData loads)
  const shouldFetchCases = !isLoadingRevenue && !!customerName;

  // Fetch three separate support case datasets with date range and drill-down filters
  const { data: caseStatusData, isLoading: isLoadingCaseStatus } = useCustomerCaseStatusDistribution(
    shouldFetchCases ? customerName : '',
    dateRange.startMonth,
    dateRange.endMonth,
    null,
    null,
    productItemFilter
  );
  const { data: openCasesData, isLoading: isLoadingOpenCases } = useCustomerOpenCasesTimeline(
    shouldFetchCases ? customerName : '',
    dateRange.startMonth,
    dateRange.endMonth,
    null,
    null,
    productItemFilter
  );
  const { data: resolvedCasesData, isLoading: isLoadingResolvedCases } = useCustomerResolvedCasesTimeline(
    shouldFetchCases ? customerName : '',
    dateRange.startMonth,
    dateRange.endMonth,
    null,
    null,
    productItemFilter
  );

  // Combine all support case data for KPI calculations
  const supportCaseData = {
    data: [
      ...(caseStatusData?.data || []),
      ...(openCasesData?.data || []),
      ...(resolvedCasesData?.data || [])
    ]
  };
  const isLoadingSupport = isLoadingCaseStatus || isLoadingOpenCases || isLoadingResolvedCases;

  // Smart prefetch: Load active tab first, then background load others after delay
  useEffect(() => {
    if (customerId) {
      setLoadedTabs(prev => new Set(prev).add(activeTab));
      const timer = setTimeout(() => {
        setLoadedTabs(new Set(['revenue', 'churn', 'support']));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [customerId, activeTab]);


  // Calculate KPIs for customer detail view
  const kpis = useMemo(() => {
    const totalRevenue = monthlyRevenueData?.data?.reduce((sum, row) => sum + (row.total_revenue || 0), 0) || 0;
    const avgRevenue = (monthlyRevenueData?.data && monthlyRevenueData.data.length > 0)
      ? totalRevenue / monthlyRevenueData.data.length
      : 0;
    const totalCases = supportCaseData?.data?.length || 0;
    const openCases = supportCaseData?.data?.filter(c => c.Status === 'Open').length || 0;
    const highRiskProducts = churnData?.records?.filter(r => r.risk_score_category === 'High Risk').length || 0;

    return [
      {
        id: 'customer-total-revenue',
        label: 'Total Revenue',
        value: isLoadingRevenue ? <KPILoader /> : formatRevenue(totalRevenue),
        trend: 'period total',
        trendUp: true,
        icon: DollarSign,
        color: 'emerald' as const,
      },
      {
        id: 'customer-avg-revenue',
        label: 'Average Revenue',
        value: isLoadingRevenue ? <KPILoader /> : formatRevenue(avgRevenue, 2),
        trend: 'per month',
        trendUp: true,
        icon: TrendingUp,
        color: 'indigo' as const,
      },
      {
        id: 'customer-total-cases',
        label: 'Support Cases',
        value: isLoadingSupport ? <KPILoader /> : totalCases.toLocaleString(),
        trend: 'total cases',
        trendUp: true,
        icon: Activity,
        color: 'blue' as const,
      },
      {
        id: 'customer-open-cases',
        label: 'Open Cases',
        value: isLoadingSupport ? <KPILoader /> : openCases.toLocaleString(),
        trend: `${((openCases / totalCases) * 100).toFixed(0)}% open`,
        trendUp: false,
        icon: AlertCircle,
        color: 'amber' as const,
      },
      {
        id: 'customer-high-risk',
        label: 'High Risk Items',
        value: isLoadingChurn ? <KPILoader /> : highRiskProducts.toLocaleString(),
        trend: 'churn risk',
        trendUp: false,
        icon: Zap,
        color: 'violet' as const,
      },
    ];
  }, [monthlyRevenueData, supportCaseData, churnData, isLoadingRevenue, isLoadingSupport, isLoadingChurn]);

  // Process churn data for table (only needed for the inline table, not chart)
  const churnTableData = useMemo(() => {
    if (!churnData?.records) return [];
    return churnData.records.map(record => ({
      ...record,
      churnProbability: (record.churn_probability * 100).toFixed(1),
      totalRevenueFormatted: record.total_revenue.toFixed(2)
    }));
  }, [churnData]);

  // Extract available product items from churn data (product_item_name field)
  const availableProductItems = useMemo(() => {
    const items = new Set<string>();
    // Extract from churn data
    churnData?.records?.forEach((record: any) => {
      if (record.product_item_name) {
        items.add(record.product_item_name);
      }
    });
    // Also extract from case data if available
    supportCaseData?.data?.forEach((caseItem: any) => {
      if (caseItem.ProductItemName) {
        items.add(caseItem.ProductItemName);
      }
    });
    return Array.from(items).sort();
  }, [churnData, supportCaseData]);

  return (
    <div className={`min-h-screen bg-slate-50 ${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} animate-in fade-in duration-700`}>
      <div className={`${RESPONSIVE_CONFIG.container.maxWidth} mx-auto w-full ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`}>

        {/* Header with back button */}
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
            title="Go back"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900">{customerName || 'Customer'}</h1>
            <div className="flex gap-2 items-center text-sm text-slate-500">
              <span>{customerId}</span>
            </div>
          </div>
        </div>

        {/* Date Range Filter */}
        <DateRangeFilter />

        {/* Product Item Filter */}
        <div className="mb-6 p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
          <div className="max-w-xs">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Filter by Product Item</label>
            <div className="relative">
              <select
                value={productItemFilter || ''}
                onChange={(e) => setProductItemFilter(e.target.value || null)}
                className="appearance-none w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer pr-8"
                title="Select a Product Item or leave blank for all"
              >
                <option value="">All Product Items</option>
                {availableProductItems.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* KPI Grid - Matching Stage 0 Style */}
        <KPIGrid kpis={kpis} />

        {/* Dynamic Tab Navigation */}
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
          {loadedTabs.has('revenue') && (
            <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'revenue' ? 'hidden' : ''}`}>
              <BentoGrid>
                {/* Monthly Revenue Trend */}
                <BentoGridItem size="12x4" title="Monthly Revenue Trend" description="Customer revenue over selected period" showHeader noPadding>
                  <div className="h-full w-full p-4">
                    <Suspense fallback={<ChartLoader />}>
                      <CustomerRevenueChart customerId={customerId} height="100%" productItem={productItemFilter} />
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
                {/* Churn Risk Table (12x4) */}
                <BentoGridItem size="12x4" title="Product Item Churn Risk" description="Churn probability and revenue per product item" showHeader noPadding>
                  <div className="h-full w-full p-4 overflow-auto">
                    {isLoadingChurn ? (
                      <ChartLoader />
                    ) : churnTableData.length > 0 ? (
                      <table className="w-full text-sm">
                        <thead className="border-b border-slate-200 sticky top-0 bg-slate-50">
                          <tr>
                            <th className="text-left px-4 py-2 font-semibold text-slate-700">Product Item</th>
                            <th className="text-right px-4 py-2 font-semibold text-slate-700">Churn Probability</th>
                            <th className="text-right px-4 py-2 font-semibold text-slate-700">Risk Category</th>
                            <th className="text-right px-4 py-2 font-semibold text-slate-700">Total Revenue</th>
                          </tr>
                        </thead>
                        <tbody>
                          {churnTableData.map((item, idx) => (
                            <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                              <td className="px-4 py-3 text-slate-700 font-medium">{item.product_item_name}</td>
                              <td className="text-right px-4 py-3">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                                  {item.churnProbability}%
                                </span>
                              </td>
                              <td className="text-right px-4 py-3">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                  item.risk_score_category === 'High Risk' ? 'bg-red-100 text-red-700' :
                                  item.risk_score_category === 'Medium Risk' ? 'bg-amber-100 text-amber-700' :
                                  'bg-green-100 text-green-700'
                                }`}>
                                  {item.risk_score_category}
                                </span>
                              </td>
                              <td className="text-right px-4 py-3 text-slate-700 font-semibold">${item.totalRevenueFormatted}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="text-center text-slate-500 py-8">No churn data available</div>
                    )}
                  </div>
                </BentoGridItem>

                {/* Churn Probability Bar Chart (12x3) */}
                <BentoGridItem size="12x3" title="Product-wise Churn Probability" description="Comparison of churn probability across products" showHeader noPadding>
                  <div className="h-full w-full p-4">
                    <Suspense fallback={<ChartLoader />}>
                      <CustomerChurnRisk customerId={customerId} height="100%" />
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
                {/* Opened vs Resolved Cases Timeline (6x3) */}
                <BentoGridItem
                  size="6x3"
                  title="Opened vs Resolved Cases by Month"
                  description="Timeline showing monthly trends of opened and resolved support cases"
                  showHeader
                  noPadding
                >
                  <div className="h-full w-full p-4">
                    <Suspense fallback={<ChartLoader />}>
                      <CustomerSupportCases customerName={customerName} height="100%" bu={buFilter} product={productFilter} productItem={productItemFilter} />
                    </Suspense>
                  </div>
                </BentoGridItem>

                {/* Case Status Distribution (6x3) */}
                <BentoGridItem
                  size="6x3"
                  title="Case Status Distribution"
                  description="Overall breakdown of all case statuses for the selected period"
                  showHeader
                  noPadding
                >
                  <div className="h-full w-full p-4">
                    {isLoadingSupport ? (
                      <ChartLoader />
                    ) : caseStatusData?.data && caseStatusData.data.length > 0 ? (
                      <CaseStatusDistributionChart data={caseStatusData.data} />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        No case status data available
                      </div>
                    )}
                  </div>
                </BentoGridItem>
              </BentoGrid>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDetailView;
