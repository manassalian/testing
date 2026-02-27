// /**
//  * useBacklogTrend Hook
//  *
//  * Fetches backlog trend data using TWO API calls:
//  * 1. Opened tickets by month (opened_yyyymm)
//  * 2. Resolved tickets by month (resolved_yyyymm)
//  *
//  * Then calculates cumulative backlog: cumOpened - cumResolved
//  *
//  * POST /support_case/metric-report?level={level}&metric_name=opened_yyyymm
//  * POST /support_case/metric-report?level={level}&metric_name=resolved_yyyymm
//  *
//  * Supports all levels: overall, bu, division, main_product, sub_product, product_item
//  */

// import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
// import { fetchSupportCaseMetrics, CaseStatusFilter } from '@/services/api/backendApi';
// import { useDateRangeStore } from '@/store/dateRangeStore';
// import { useSelectedBuStore } from '@/store/selectedBuStore';
// import { useActiveStageStore } from '@/store/activeStageStore';
// import { isDateRangeValid } from '@/utils/dateRange';

// export interface BacklogTrendData {
//   month: string;  // Formatted month (e.g., "Jan 2026")
//   monthKey: number;  // YYYYMM format (e.g., 202601)
//   opened: number;  // Tickets opened this month
//   resolved: number;  // Tickets resolved this month
//   backlog: number;  // Cumulative backlog (cumOpened - cumResolved)
// }

// interface BacklogTrendResult {
//   data: BacklogTrendData[];
//   totalOpened: number;
//   totalResolved: number;
//   currentBacklog: number;
//   isLoading: boolean;
//   error: Error | null;
// }

// /**
//  * Format YYYYMM to readable month string
//  */
// function formatMonth(monthKey: number): string {
//   const monthStr = monthKey.toString();
//   const year = monthStr.substring(0, 4);
//   const month = monthStr.substring(4, 6);

//   const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
//     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//   const monthIndex = parseInt(month, 10) - 1;

//   return `${monthNames[monthIndex]} ${year}`;
// }

// /**
//  * Determine API level and build filters based on parameters
//  */
// function getLevelAndFilters(params: {
//   divisionName?: string | null;
//   buId?: string | null;
//   buName?: string | null;
//   productName?: string | null;
//   subProductName?: string | null;
//   itemProductName?: string | null;
// }): { level: string; filters: CaseStatusFilter } {
//   const { divisionName, buId, buName, productName, subProductName, itemProductName } = params;

//   if (itemProductName) {
//     return {
//       level: 'product_item',
//       filters: { ProductItemName: [itemProductName] }
//     };
//   }

//   if (subProductName) {
//     return {
//       level: 'sub_product',
//       filters: { SubProductName: [subProductName] }
//     };
//   }

//   if (productName) {
//     return {
//       level: 'main_product',
//       filters: { MainProductName: [productName] }
//     };
//   }

//   if (buId && buName) {
//     return {
//       level: 'bu',
//       filters: { ServiceBusinessUnit: [buName] }
//     };
//   }

//   if (divisionName) {
//     return {
//       level: 'division',
//       filters: { Division: [divisionName] }
//     };
//   }

//   return {
//     level: 'overall',
//     filters: {}
//   };
// }

// /**
//  * Fetch backlog trend (cumulative backlog from two separate API calls)
//  * Makes two API calls: opened_yyyymm and resolved_yyyymm metrics
//  */
// export function useBacklogTrend(params: {
//   divisionName?: string | null;
//   buId?: string | null;
//   productName?: string | null;
//   subProductName?: string | null;
//   itemProductName?: string | null;
// } = {}): BacklogTrendResult {
//   const { divisionName, buId, productName, subProductName, itemProductName } = params;

//   // Get BU name from store (if buId provided)
//   const buName = useSelectedBuStore(state => state.selectedBuName);

//   // Get date range from store
//   const dateRange = useDateRangeStore(state => state.dateRange);

//   // Get active stage to prevent fetching when not on correct stage
//   const activeStage = useActiveStageStore(state => state.activeStage);

//   // Determine required stage based on parameters
//   const requiredStage = itemProductName ? 'product_item' :
//     subProductName ? 'sub_product' :
//       productName ? 'product' :
//         buId ? 'bu' :
//           divisionName ? 'division' : 'overall';

//   // CRITICAL: If we are on BU stage, we MUST have a BU name
//   const hasRequiredBuName = (requiredStage !== 'bu') || !!buName;
//   const isEnabled = activeStage === requiredStage && isDateRangeValid(dateRange) && hasRequiredBuName;

//   const { data, isLoading, error } = useAuthenticatedQuery({
//     queryKey: ['backlog-trend', dateRange.startMonth, dateRange.endMonth, divisionName, buId, buName, productName, subProductName, itemProductName],
//     enabled: isEnabled,
//     staleTime: 10 * 60 * 1000,  // 10 minutes - support metrics batched daily
//     refetchOnWindowFocus: false,
//     retry: 1,
//     queryFn: async () => {
//       console.log('[useBacklogTrend] 🚀 queryFn EXECUTING for level:', requiredStage);

//       const { level, filters } = getLevelAndFilters({ ...params, buName });
//       const dateFilter = [dateRange.startMonth!, dateRange.endMonth!];

//       try {
//         // Build filters with date range
//         const dateFilters = {
//           ...filters,
//           Opened_YYYYMM: dateFilter,  // Used for opened query
//           Resolved_YYYYMM: dateFilter // Used for resolved query
//         };

//         console.log('[useBacklogTrend] Fetching for level:', level, 'filters:', JSON.stringify(filters));

//         // CALL 1: Get opened tickets by month
//         const openedData = await fetchSupportCaseMetrics(
//           level,
//           'opened_yyyymm',
//           { ...filters, Opened_YYYYMM: dateFilter }
//         );

//         console.log('[useBacklogTrend] Opened data:', openedData.length, 'records');

//         // CALL 2: Get resolved tickets by month
//         const resolvedData = await fetchSupportCaseMetrics(
//           level,
//           'opened_yyyymm',  // ✅ Changed: Group by opened month (not resolved month)
//           { ...filters, Resolved_YYYYMM: dateFilter }
//         );

//         console.log('[useBacklogTrend] Resolved data:', resolvedData.length, 'records');

//         if (!openedData || !resolvedData) {
//           console.warn('[useBacklogTrend] Missing data from API calls');
//           return [];
//         }

//         // Create maps for quick lookup
//         const openedMap = new Map<number, number>();
//         const resolvedMap = new Map<number, number>();

//         // Populate opened map
//         openedData.forEach(item => {
//           const monthKey = item.opened_yyyymm || 0;
//           if (monthKey) {
//             openedMap.set(monthKey, (item.total_support_tickets || 0));
//           }
//         });

//         // Populate resolved map
//         resolvedData.forEach(item => {
//           const monthKey = item.opened_yyyymm || 0;  // ✅ Changed: Group by opened month (not resolved month)
//           if (monthKey) {
//             resolvedMap.set(monthKey, (item.total_support_tickets || 0));
//           }
//         });

//         // Get all unique months and sort them
//         const allMonths = Array.from(new Set([
//           ...openedMap.keys(),
//           ...resolvedMap.keys()
//         ])).sort((a, b) => a - b);

//         if (allMonths.length === 0) {
//           console.warn('[useBacklogTrend] No months found in data');
//           return [];
//         }

//         // Calculate cumulative backlog
//         let cumulativeOpened = 0;
//         let cumulativeResolved = 0;

//         const backlogData: BacklogTrendData[] = allMonths.map(monthKey => {
//           const opened = openedMap.get(monthKey) || 0;
//           const resolved = resolvedMap.get(monthKey) || 0;

//           cumulativeOpened += opened;
//           cumulativeResolved += resolved;

//           return {
//             month: formatMonth(monthKey),
//             monthKey,
//             opened,
//             resolved,
//             backlog: cumulativeOpened - cumulativeResolved
//           };
//         });

//         console.log('[useBacklogTrend] ✅ Processed', backlogData.length, 'months with backlog calculation');
//         return backlogData;

//       } catch (err) {
//         console.error('[useBacklogTrend] API Error:', err);
//         throw err;
//       }
//     },
//   });

//   const totalOpened = data?.reduce((sum, d) => sum + d.opened, 0) || 0;
//   const totalResolved = data?.reduce((sum, d) => sum + d.resolved, 0) || 0;
//   const currentBacklog = data?.[data.length - 1]?.backlog || 0;

//   return {
//     data: data || [],
//     totalOpened,
//     totalResolved,
//     currentBacklog,
//     isLoading: isLoading || (activeStage === requiredStage && !isDateRangeValid(dateRange)),
//     error: error instanceof Error ? error : null,
//   };
// }
