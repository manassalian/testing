/**
 * CustomerSupportCases - Customer Support Cases Timeline
 *
 * Displays opened vs resolved cases over time for a customer
 */

import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useCustomerOpenCasesTimeline, useCustomerResolvedCasesTimeline } from '@/hooks/useCustomerDetail';
import { useDateRangeStore } from '@/store/dateRangeStore';

interface CustomerSupportCasesProps {
  customerName: string;
  height?: number | string;
  bu?: string | null;
  product?: string | null;
  productItem?: string | null;
}

const CHART_COLORS = {
  statusOpen: '#03045e',
  statusResolved: '#0096c7',
  gridStroke: '#e2e8f0',
  gridColor: '#cbd5e1',
  axisColor: '#64748b',
};

export const CustomerSupportCases: React.FC<CustomerSupportCasesProps> = ({ customerName, height = 250, bu, product, productItem }) => {
  const dateRange = useDateRangeStore(state => state.dateRange);
  const { data: openCasesData } = useCustomerOpenCasesTimeline(customerName, dateRange.startMonth, dateRange.endMonth, bu, product, productItem);
  const { data: resolvedCasesData } = useCustomerResolvedCasesTimeline(customerName, dateRange.startMonth, dateRange.endMonth, bu, product, productItem);

  const chartData = useMemo(() => {
    const timelineMap: { [key: string]: { opened: number; resolved: number } } = {};

    // Process opened cases data
    console.log('[CustomerSupportCases] openCasesData:', openCasesData);
    openCasesData?.data?.forEach(caseItem => {
      // Use Opened_YYYYMM if available, handle missing field gracefully
      const monthKey = caseItem.Opened_YYYYMM
        ? String(caseItem.Opened_YYYYMM)
        : '';

      if (monthKey && monthKey !== 'undefined') {
        timelineMap[monthKey] = timelineMap[monthKey] || { opened: 0, resolved: 0 };
        timelineMap[monthKey].opened += caseItem.case_count || 0;
        console.log(`[CustomerSupportCases] Added opened case for month ${monthKey}:`, caseItem.case_count);
      }
    });

    // Process resolved cases data
    console.log('[CustomerSupportCases] resolvedCasesData:', resolvedCasesData);
    resolvedCasesData?.data?.forEach(caseItem => {
      // Use Resolved_YYYYMM if available, handle missing field gracefully
      const monthKey = caseItem.Resolved_YYYYMM
        ? String(caseItem.Resolved_YYYYMM)
        : '';

      if (monthKey && monthKey !== 'undefined') {
        timelineMap[monthKey] = timelineMap[monthKey] || { opened: 0, resolved: 0 };
        timelineMap[monthKey].resolved += caseItem.case_count || 0;
        console.log(`[CustomerSupportCases] Added resolved case for month ${monthKey}:`, caseItem.case_count);
      }
    });

    console.log('[CustomerSupportCases] timelineMap:', timelineMap);

    const result = Object.entries(timelineMap)
      .sort((a, b) => {
        // ✅ CORRECT: Sort by numeric month key (YYYYMM) for chronological order
        const monthKeyA = parseInt(a[0]);
        const monthKeyB = parseInt(b[0]);
        return monthKeyA - monthKeyB;
      })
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
      });

    console.log('[CustomerSupportCases] final chartData:', result);
    return result;
  }, [openCasesData, resolvedCasesData]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
        <defs>
          <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={CHART_COLORS.statusOpen} stopOpacity={0.3} />
            <stop offset="95%" stopColor={CHART_COLORS.statusOpen} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={CHART_COLORS.statusResolved} stopOpacity={0.3} />
            <stop offset="95%" stopColor={CHART_COLORS.statusResolved} stopOpacity={0} />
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
          formatter={(value) => <span className="text-slate-700 font-semibold">{value.charAt(0).toUpperCase() + value.slice(1)}</span>}
        />
        <Area
          type="monotone"
          dataKey="opened"
          stroke={CHART_COLORS.statusOpen}
          strokeWidth={2}
          fill="url(#colorOpened)"
        />
        <Area
          type="monotone"
          dataKey="resolved"
          stroke={CHART_COLORS.statusResolved}
          strokeWidth={2}
          fill="url(#colorResolved)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default CustomerSupportCases;
