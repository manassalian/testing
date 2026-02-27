/**
 * useGeographicRevenueData Hook
 *
 * Fetches geographic revenue and customer distribution from real backend API
 * POST /subscription_revenue/metrics?level=overall|bu|product&extra_dimensions=country
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - Optional BU filtering via buId parameter
 * - Optional Product filtering via productName parameter
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 * - Transforms backend data to match RegionDistribution component interface
 */

import { useMemo } from 'react';
import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { fetchGeographicCustomerReport, type GeographicReportRequest } from '@/services/geography';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid, toRevenueFilter } from '@/utils/dateRange';

export interface CountryData {
  code: string;
  name: string;
  customers: number;
  revenue: number; // Millions
  rank?: number;
  color: string;
}

export interface EuropeRegionData {
  topCountries: CountryData[];
  otherCountries: CountryData[];
  allCountries: CountryData[];
  totalCustomers: number;
  totalRevenue: number;
  isLoading: boolean;
  error: Error | null;
  getCountryByCode: (code: string) => CountryData | undefined;
}

const countryNames: Record<string, string> = {
  'NO': 'Norway', 'FI': 'Finland', 'DK': 'Denmark', 'PL': 'Poland', 'SE': 'Sweden',
  'BE': 'Belgium', 'CH': 'Switzerland', 'DE': 'Germany', 'EE': 'Estonia', 'ES': 'Spain',
  'FR': 'France', 'GB': 'United Kingdom', 'IE': 'Ireland', 'IS': 'Iceland', 'IT': 'Italy',
  'LT': 'Lithuania', 'LU': 'Luxembourg', 'LV': 'Latvia', 'NL': 'Netherlands', 'RO': 'Romania',
  'SI': 'Slovenia', 'SJ': 'Svalbard & Jan Mayen', 'SK': 'Slovakia', 'AT': 'Austria',
  'UK': 'United Kingdom' // Alias
};

const colors = {
  rank1: '#03045e', // brand-900
  rank2: '#023e8a', // brand-800
  rank3: '#0077b6', // brand-700
  rank4: '#0096c7', // brand-600
  rank5: '#00b4d8', // brand-500
  others: '#ade8f4', // brand-200
  selected: '#03045e' // brand-900
};

/**
 * Fetch geographic revenue distribution with date range and optional BU/Product/SubProduct/ProductItem filtering
 * Calls: POST /subscription_revenue/metrics?level=overall|bu|product|sub_product|product_item&extra_dimensions=country
 *
 * @param buId - Optional Business Unit ID for BU-level filtering
 * @param productName - Optional Product name for product-level filtering
 * @param subProductName - Optional Sub-Product name for sub-product-level filtering
 * @param itemProductName - Optional Product Item name for product-item-level filtering
 */
export function useGeographicRevenueData(buId?: string | null, productName?: string | null, subProductName?: string | null, itemProductName?: string | null): EuropeRegionData {
  console.log('[useGeographicRevenueData] Hook called with buId:', buId, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine level based on parameters
  const level = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'product' : (buId ? 'bu' : 'overall')));

  // Determine required stage based on parameters
  const requiredStage = itemProductName ? 'product_item' :
    subProductName ? 'sub_product' :
      productName ? 'product' :
        buId ? 'bu' : 'overall';

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useGeographicRevenueData] 🔍 Enabled check:', {
      activeStage,
      requiredStage,
      matches: activeStage === requiredStage,
      dateRangeValid: isDateRangeValid(dateRange),
      dateRange,
      finalEnabled: activeStage === requiredStage && isDateRangeValid(dateRange)
    });
  }

  // Get BU name from store for churn API
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // React Query - fetches revenue and churn data separately
  const { data: apiData, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['geographic-revenue-churn-data', level, buId, productName, subProductName, itemProductName, dateRange.startMonth, dateRange.endMonth],  // Cache key includes all parameters and date range
    queryFn: async () => {
      // Build filters for revenue API
      const revenueFilters: any = toRevenueFilter(dateRange);

      // Add BU filter if buId provided
      if (buId && level === 'bu') {
        revenueFilters.bu_id = [buId];
      }

      // Add Product filter if productName provided
      if (productName && level === 'product') {
        revenueFilters.product_name = [productName];
      }

      // Add Sub-Product filter if subProductName provided
      if (subProductName && level === 'sub_product') {
        revenueFilters.sub_product_name = [subProductName];
        console.log('[useGeographicRevenueData] ✅ Added SubProduct filter:', subProductName);
      } else if (itemProductName && level === 'product_item') {
        revenueFilters.product_item_name = [itemProductName];
        console.log('[useGeographicRevenueData] ✅ Added ProductItem filter:', itemProductName);
      }

      console.log('[useGeographicRevenueData] 🔍 Revenue filters:', JSON.stringify(revenueFilters, null, 2));

      // Fetch revenue data (without customer count)
      const revenueData = await fetchRevenueMetrics(
        level,
        ['country'],  // Extra dimension: country
        ['total_revenue'],  // Metric: revenue only (removed total_customer)
        revenueFilters
      );

      // Build request for new geographic customer count API
      const geoRequest: GeographicReportRequest = { group_by: 'country' };

      // Date range: pass YYYYMM format directly (e.g., 202507)
      if (dateRange.startMonth && dateRange.endMonth) {
        geoRequest.month_from = dateRange.startMonth;
        geoRequest.month_to = dateRange.endMonth;
      }

      // Hierarchy filters (match geography API field names)
      if (buId && buName) {
        geoRequest.bu = buName;
      }
      if (productName && (level === 'product' || level === 'sub_product')) {
        // sub_product has no direct API filter; parent productName is the best approximation
        geoRequest.product = productName;
      }
      if (itemProductName && level === 'product_item') {
        geoRequest.product_item = itemProductName;
      }

      const geoData = await fetchGeographicCustomerReport(geoRequest);
      console.log('[useGeographicRevenueData] ✅ Received revenue data:', revenueData?.length, 'records');
      console.log('[useGeographicRevenueData] ✅ Received geo customer data:', geoData?.length, 'records');

      // Combine revenue and geo customer data by country_code
      const combinedData = revenueData.map(revenueItem => {
        const geoItem = geoData.find(g =>
          (g.Customer_Country_Code || '').toUpperCase() === (revenueItem.country_code || '').toUpperCase()
        );
        return {
          ...revenueItem,
          total_customer: geoItem?.customer_count || 0
        };
      });

      console.log('[useGeographicRevenueData] 🔄 Combined data:', combinedData?.length, 'records');
      return combinedData;
    },
    // Only fetch when active stage matches required stage AND date range is valid
    enabled: activeStage === requiredStage && isDateRangeValid(dateRange),
  });

  // Transform and process data
  return useMemo(() => {
    // Default empty state
    if (!apiData || apiData.length === 0) {
      console.warn('[useGeographicRevenueData] No data available, returning empty state');
      return {
        topCountries: [],
        otherCountries: [],
        allCountries: [],
        totalCustomers: 0,
        totalRevenue: 0,
        isLoading,
        error,
        getCountryByCode: () => undefined
      };
    }

    console.log('[useGeographicRevenueData] Processing', apiData.length, 'country records');

    // Transform API response to CountryData format
    // STEP 1: Group and aggregate by country_code (handle duplicates from multiple products)
    const countryMap = new Map<string, { code: string; name: string; customers: number; revenue: number }>();

    apiData
      .filter(item => item.country_code) // Only include records with country_code
      .forEach(item => {
        const code = item.country_code?.toUpperCase() || 'UNKNOWN';
        const name = countryNames[code] || item.country || code;
        const customers = item.total_customer || 0;
        const revenue = item.total_revenue || 0; // Raw value - formatCurrency handles M/K conversion

        // Aggregate if country already exists
        if (countryMap.has(code)) {
          const existing = countryMap.get(code)!;
          existing.customers += customers;
          existing.revenue += revenue;
        } else {
          countryMap.set(code, { code, name, customers, revenue });
        }
      });

    // STEP 2: Convert to array and sort by revenue descending
    const countryDataList: CountryData[] = Array.from(countryMap.values())
      .map(item => ({
        ...item,
        rank: 0, // Will be assigned below
        color: '' // Will be assigned below
      }))
      .sort((a, b) => b.revenue - a.revenue); // Sort by revenue descending

    console.log('[useGeographicRevenueData] Aggregated', countryDataList.length, 'unique countries');

    // Assign ranks and colors to top 5
    const topCountries = countryDataList.slice(0, 5).map((c, idx) => ({
      ...c,
      rank: idx + 1,
      color: (colors as any)[`rank${idx + 1}`]
    }));

    // Assign color to others and sort alphabetically
    const otherCountries = countryDataList.slice(5).map(c => ({
      ...c,
      color: colors.others
    })).sort((a, b) => a.name.localeCompare(b.name));

    const allCountries = [...topCountries, ...otherCountries];

    const result = {
      topCountries,
      otherCountries,
      allCountries,
      totalCustomers: allCountries.reduce((s, c) => s + c.customers, 0),
      totalRevenue: allCountries.reduce((s, c) => s + c.revenue, 0),
      isLoading,
      error,
      getCountryByCode: (code: string) => allCountries.find(c => c.code === code)
    };

    console.log('[useGeographicRevenueData] Processed data:', {
      topCountries: result.topCountries.length,
      otherCountries: result.otherCountries.length,
      totalCustomers: result.totalCustomers,
      totalRevenue: result.totalRevenue.toFixed(2)
    });

    return result;
  }, [apiData, isLoading, error]);
}
