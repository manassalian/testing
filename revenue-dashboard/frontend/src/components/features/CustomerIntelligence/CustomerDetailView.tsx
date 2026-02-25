import React, { lazy, Suspense, useState, useEffect, useMemo } from 'react';
import { ArrowLeft, DollarSign, TrendingUp, AlertCircle, Activity, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { KPILoader } from '@/components/common/loaders';
import { useCustomerMonthlyRevenue, useCustomerChurnPredictions, useCustomerSupportCases } from '@/hooks/useCustomerDetail';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import DateRangeFilter from '@/components/common/widgets/DateRangeFilter/DateRangeFilter';
import { TabNavigation } from '@/components/common/layout/TabNavigation';
import { ChartLoader } from '@/components/common';
import { formatRevenue } from '@/utils/formatters';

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
  productItem?: string;
}

const CHART_COLORS = {
  // Professional dark navy theme matching RevenueTrend
  primary: '#03045e',           // Dark navy blue (main line/area)
  primaryLight: '#023e8a',      // Slightly lighter for active states
  gridColor: '#cbd5e1',         // Light gray for grid lines
  gridStroke: '#e2e8f0',        // Dashed grid stroke
  axisColor: '#64748b',         // Slate gray for axes
  axisStroke: '#cbd5e1',        // Axis line stroke

  // Status colors for case distribution
  success: '#10b981',           // Green for resolved
  warning: '#f59e0b',           // Amber for open
  danger: '#ef4444',            // Red for high risk

  // Pie chart colors
  colors: ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6', '#03045e']
};

export const CustomerDetailView: React.FC<CustomerDetailViewProps> = ({ customerId, productItem }) => {
  const navigate = useNavigate();

  console.log('[CustomerDetailView] customerId from props:', customerId);
  console.log('[CustomerDetailView] productItem from props:', productItem);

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

  // Fetch customer data with date range from store
  const { data: monthlyRevenueData, isLoading: isLoadingRevenue } = useCustomerMonthlyRevenue(
    customerId,
    dateRange.startMonth,
    dateRange.endMonth
  );
  const { data: churnData, isLoading: isLoadingChurn } = useCustomerChurnPredictions(customerId);

  // Extract customer_name from monthly revenue data for case query
  const customerName = monthlyRevenueData?.data?.[0]?.customer_name || '';
  const { data: supportCaseData, isLoading: isLoadingSupport } = useCustomerSupportCases(
    customerName,
    dateRange.startMonth,
    dateRange.endMonth,
    productItem
  );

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

  // Process monthly revenue data for chart (convert YYYYMM to readable month)
  const revenueChartData = useMemo(() => {
    if (!monthlyRevenueData?.data) return [];
    return monthlyRevenueData.data.map(row => {
      const monthStr = String(row.month);
      const year = monthStr.substring(0, 4);
      const month = monthStr.substring(4, 6);
      const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString('default', { month: 'short' });
      return {
        name: `${monthName} ${year}`,
        revenue: parseFloat(row.total_revenue.toFixed(2)),
        ...row
      };
    });
  }, [monthlyRevenueData]);

  // Process churn data for table and chart
  const churnTableData = useMemo(() => {
    if (!churnData?.records) return [];
    return churnData.records.map(record => ({
      ...record,
      churnProbability: (record.churn_probability * 100).toFixed(1),
      totalRevenueFormatted: record.total_revenue.toFixed(2)
    }));
  }, [churnData]);

  // Process case data for status distribution
  const caseStatusData = useMemo(() => {
    if (!supportCaseData?.data) return [];
    const statusCount: { [key: string]: number } = {};
    supportCaseData.data.forEach(caseItem => {
      statusCount[caseItem.Status] = (statusCount[caseItem.Status] || 0) + caseItem.case_count;
    });
    return Object.entries(statusCount).map(([status, count]) => ({
      name: status,
      value: count
    }));
  }, [supportCaseData]);

  // Process case data for opened vs resolved timeline
  const caseTimelineData = useMemo(() => {
    if (!supportCaseData?.data) return [];
    const timelineMap: { [key: string]: { opened: number; resolved: number } } = {};

    supportCaseData.data.forEach(caseItem => {
      const openedKey = String(caseItem.Opened_YYYYMM || '');
      if (openedKey && caseItem.Status === 'Open') {
        timelineMap[openedKey] = timelineMap[openedKey] || { opened: 0, resolved: 0 };
        timelineMap[openedKey].opened += caseItem.case_count;
      }
      const resolvedKey = String(caseItem.Resolved_YYYYMM || '');
      if (resolvedKey && caseItem.Status === 'Closed') {
        timelineMap[resolvedKey] = timelineMap[resolvedKey] || { opened: 0, resolved: 0 };
        timelineMap[resolvedKey].resolved += caseItem.case_count;
      }
    });

    return Object.entries(timelineMap)
      .map(([month, data]) => {
        const monthStr = String(month);
        const year = monthStr.substring(0, 4);
        const monthNum = monthStr.substring(4, 6);
        const monthName = new Date(parseInt(year), parseInt(monthNum) - 1).toLocaleString('default', { month: 'short' });
        return {
          name: `${monthName} ${year}`,
          opened: data.opened,
          resolved: data.resolved
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [supportCaseData]);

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
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{customerName || 'Customer'}</h1>
            <p className="text-sm text-slate-500">{customerId}</p>
          </div>
        </div>

        {/* Date Range Filter */}
        <DateRangeFilter />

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
                  <div className="h-full w-full p-4 flex items-center justify-center">
                    {isLoadingRevenue ? (
                      <ChartLoader />
                    ) : revenueChartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                          <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={CHART_COLORS.primary} stopOpacity={0.2} />
                              <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={CHART_COLORS.gridStroke}
                            vertical={false}
                            strokeWidth={1}
                          />
                          <XAxis
                            dataKey="name"
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 14, fontWeight: 600 }}
                            dy={10}
                          />
                          <YAxis
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 14, fontWeight: 600 }}
                            width={65}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: '12px',
                              border: `2px solid ${CHART_COLORS.gridStroke}`,
                              boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                              padding: '10px 14px',
                              fontSize: '14px'
                            }}
                            formatter={(value: any) => [
                              <span className="font-bold text-slate-900 text-sm">${Number(value).toFixed(2)}</span>,
                              <span className="text-slate-500 text-sm">Revenue</span>
                            ]}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke={CHART_COLORS.primary}
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            dot={{
                              fill: CHART_COLORS.primary,
                              stroke: '#fff',
                              strokeWidth: 2.5,
                              r: 5
                            }}
                            activeDot={{
                              fill: CHART_COLORS.primaryLight,
                              stroke: '#fff',
                              strokeWidth: 3,
                              r: 7,
                              style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
                            }}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center text-slate-500">No revenue data available</div>
                    )}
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
                  <div className="h-full w-full p-4 flex items-center justify-center">
                    {isLoadingChurn ? (
                      <ChartLoader />
                    ) : churnTableData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={churnTableData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={CHART_COLORS.gridStroke}
                            vertical={false}
                            strokeWidth={1}
                          />
                          <XAxis
                            dataKey="product_item_name"
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
                            angle={-45}
                            textAnchor="end"
                            height={100}
                          />
                          <YAxis
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
                            width={65}
                            label={{ value: 'Churn %', angle: -90, position: 'insideLeft' }}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: '12px',
                              border: `2px solid ${CHART_COLORS.gridStroke}`,
                              boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                              padding: '10px 14px',
                              fontSize: '14px'
                            }}
                            formatter={(value) => [
                              <span className="font-bold text-slate-900 text-sm">{Number(value).toFixed(1)}%</span>,
                              <span className="text-slate-500 text-sm">Probability</span>
                            ]}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
                          />
                          <Bar
                            dataKey="churnProbability"
                            fill={CHART_COLORS.primary}
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center text-slate-500">No churn data available</div>
                    )}
                  </div>
                </BentoGridItem>
              </BentoGrid>
            </div>
          )}

          {/* --- TAB 3: SUPPORT CASES --- */}
          {loadedTabs.has('support') && (
            <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeTab !== 'support' ? 'hidden' : ''}`}>
              <BentoGrid>
                {/* Case Status Distribution (6x3) */}
                <BentoGridItem size="6x3" title="Case Status Distribution" description="Current distribution of case statuses" showHeader noPadding>
                  <div className="h-full w-full p-4 flex items-center justify-center">
                    {isLoadingSupport ? (
                      <ChartLoader />
                    ) : caseStatusData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={caseStatusData}
                            cx="50%"
                            cy="50%"
                            labelLine={true}
                            label={({ name, value }) => `${name}: ${value}`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {caseStatusData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={CHART_COLORS.colors[index % CHART_COLORS.colors.length]} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              borderRadius: '12px',
                              border: `2px solid ${CHART_COLORS.gridStroke}`,
                              boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                              padding: '10px 14px',
                              fontSize: '14px'
                            }}
                            formatter={(value) => [
                              <span className="font-bold text-slate-900 text-sm">{value} cases</span>,
                              <span className="text-slate-500 text-sm">Total</span>
                            ]}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center text-slate-500">No support data available</div>
                    )}
                  </div>
                </BentoGridItem>

                {/* Open vs Resolved Trend (6x3) */}
                <BentoGridItem size="6x3" title="Opened vs Resolved Trend" description="Timeline of case openings and resolutions" showHeader noPadding>
                  <div className="h-full w-full p-4 flex items-center justify-center">
                    {isLoadingSupport ? (
                      <ChartLoader />
                    ) : caseTimelineData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={caseTimelineData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={CHART_COLORS.gridStroke}
                            vertical={false}
                            strokeWidth={1}
                          />
                          <XAxis
                            dataKey="name"
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
                          />
                          <YAxis
                            axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
                            width={50}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: '12px',
                              border: `2px solid ${CHART_COLORS.gridStroke}`,
                              boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                              padding: '10px 14px',
                              fontSize: '14px'
                            }}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
                          />
                          <Legend
                            wrapperStyle={{ paddingTop: '20px' }}
                            iconType="line"
                            formatter={(value) => <span className="text-slate-700 font-semibold">{value.charAt(0).toUpperCase() + value.slice(1)}</span>}
                          />
                          <Line
                            type="monotone"
                            dataKey="opened"
                            stroke={CHART_COLORS.warning}
                            strokeWidth={3}
                            dot={{ fill: CHART_COLORS.warning, r: 4, strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 3 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="resolved"
                            stroke={CHART_COLORS.success}
                            strokeWidth={3}
                            dot={{ fill: CHART_COLORS.success, r: 4, strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 3 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center text-slate-500">No support data available</div>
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
