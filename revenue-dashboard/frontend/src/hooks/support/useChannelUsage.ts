/**
 * useChannelUsage Hook
 *
 * Fetches support case channel distribution (Email, Phone, Web Portal, etc.)
 * POST /support_case/metric-report?level={level}&metric_name=contact_channel
 *
 * Filters by date range from store (defaults to 6 months)
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid, toSupportFilter } from '@/utils/dateRange';

export interface ChannelUsageData {
  channel: string;        // "Email", "Phone", "Web Portal", etc.
  count: number;          // Number of tickets via this channel
  percentage: number;     // Percentage of total
}

interface ChannelUsageResult {
  data: ChannelUsageData[];
  totalTickets: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch channel usage distribution for BU, Product, Sub-Product, or Product Item level
 * Filters by BU/Product/SubProduct/ProductItem and date range from stores
 */
export function useChannelUsage(divisionName?: string | null, buId?: string | null, productName?: string | null, subProductName?: string | null, itemProductName?: string | null): ChannelUsageResult {
  const buName = useSelectedBuStore(state => state.selectedBuName);
  const dateRange = useDateRangeStore(state => state.dateRange);

  console.log('[useChannelUsage] Hook called for divisionName:', divisionName, 'buId:', buId, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine level based on parameters
  const level = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'main_product' : (buId ? 'bu' : (divisionName ? 'division' : 'overall'))));

  // Determine required stage based on parameters
  const requiredStage = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'product' : (buId ? 'bu' : (divisionName ? 'division' : 'overall'))));

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useChannelUsage] 🔍 Enabled check:', {
      activeStage,
      requiredStage,
      matches: activeStage === requiredStage,
      dateRangeValid: isDateRangeValid(dateRange),
      dateRange,
      finalEnabled: activeStage === requiredStage && isDateRangeValid(dateRange)
    });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['channel-usage', level, divisionName, buName, productName, subProductName, itemProductName, dateRange.startMonth, dateRange.endMonth],
    // Only fetch when active stage matches required stage AND date range is valid
    enabled: activeStage === requiredStage && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
    queryFn: async () => {
      console.log('[useChannelUsage] 🚀 Fetching channel usage for level:', level);

      // Build filters
      const filters: any = toSupportFilter(dateRange);  // Date range filter

      if (divisionName && level === 'division') {
        filters.Division = [divisionName];
      }
      if (buName && level === 'bu') {
        filters.ServiceBusinessUnit = [buName];
      }

      // Add Product filter if productName provided
      if (productName && level === 'main_product') {
        filters.MainProductName = [productName];
      }

      // Add Sub-Product filter if subProductName provided
      if (subProductName && level === 'sub_product') {
        filters.SubProductName = [subProductName];
        console.log('[useChannelUsage] ✅ Added SubProduct filter:', subProductName);
      } else if (itemProductName && level === 'product_item') {
        filters.ProductItemName = [itemProductName];
        console.log('[useChannelUsage] ✅ Added ProductItem filter:', itemProductName);
      } else {
        console.log('[useChannelUsage] ⚠️ No specific level filter added. subProductName:', subProductName, 'itemProductName:', itemProductName, 'level:', level);
      }

      console.log('[useChannelUsage] 🔍 Final filters being sent to API:', JSON.stringify(filters, null, 2));

      // Fetch with metric_name=contact_channel to group by channel
      const apiData = await fetchSupportCaseMetrics(
        level,
        'contact_channel',  // Group by contact channel
        undefined,          // No extra dimensions
        filters
      );

      console.log('[useChannelUsage] Received data:', apiData);

      // Aggregate by channel (in case backend returns multiple records per channel)
      const channelMap = new Map<string, number>();
      apiData.forEach(item => {
        const channel = (item.contact_channel || 'Unknown').toLowerCase();
        const count = item.total_support_tickets || 0;
        channelMap.set(channel, (channelMap.get(channel) || 0) + count);
      });

      console.log('[useChannelUsage] 🔍 Aggregated channels:', Array.from(channelMap.entries()));

      // Transform to ChannelUsageData format
      const channelData: ChannelUsageData[] = Array.from(channelMap.entries()).map(([channel, count]) => ({
        channel: channel.charAt(0).toUpperCase() + channel.slice(1),  // Capitalize first letter
        count,
        percentage: 0,  // Will calculate below
      }));

      // Calculate total and percentages
      const totalTickets = channelData.reduce((sum, item) => sum + item.count, 0);
      channelData.forEach(item => {
        item.percentage = totalTickets > 0 ? Math.round((item.count / totalTickets) * 100) : 0;
      });

      // Sort by count descending
      channelData.sort((a, b) => b.count - a.count);

      console.log('[useChannelUsage] ✅ Processed', channelData.length, 'channels');
      return { channelData, totalTickets };
    },
  });

  return {
    data: data?.channelData || [],
    totalTickets: data?.totalTickets || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
