/**
 * useGeographicDivisionRevenue Hook
 *
 * Fetches geographic revenue distribution for a specific division
 * POST /subscription_revenue/metrics?level=division&extra_dimensions=country
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - Division filtering via divisionName parameter
 * - React Query caching and automatic refetch
 * - Combines revenue and churn data by country
 * - Top 5 countries ranked by revenue
 */

import { useMemo } from 'react';
import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRevenueMetrics, fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid, toRevenueFilter } from '@/utils/dateRange';

export interface CountryData {
  code: string;
  name: string;
  customers: number;
  revenue: number; // Millions
  rank?: number;
  color: string;
}

export interface GeographicDivisionRevenueResult {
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
 * Fetch geographic revenue distribution for a division
 *
 * @param divisionName - The name of the division (e.g., "Construction, Property & Infrastructure")
 * @returns Geographic distribution data with loading state
 */
export function useGeographicDivisionRevenue(divisionName: string | null | undefined): GeographicDivisionRevenueResult {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches revenue and churn data separately
  const { data: apiData, isLoading, error } = useAuthenticatedQuery({
    queryKey: [
      'geographic-division-revenue',
      divisionName,
      dateRange.startMonth,
      dateRange.endMonth
    ],
    queryFn: async () => {
      if (!divisionName) {
        throw new Error('Division name is required');
      }

      // Build filters for revenue API
      const revenueFilters: any = toRevenueFilter(dateRange);
      revenueFilters.division_name = [divisionName];

      // Build filters for churn API
      const churnFilters: any = {};
      if (dateRange.startMonth && dateRange.endMonth) {
        const dateRangeArray = [dateRange.startMonth, dateRange.endMonth];
        churnFilters.Month = dateRangeArray;
        churnFilters.Churn_Month = dateRangeArray;
      }
      churnFilters.Division = [divisionName];

      console.log('[useGeographicDivisionRevenue] 🔍 Revenue filters:', JSON.stringify(revenueFilters, null, 2));
      console.log('[useGeographicDivisionRevenue] 🔍 Churn filters:', JSON.stringify(churnFilters, null, 2));

      // Fetch revenue data (with country dimension)
      const revenueData = await fetchRevenueMetrics(
        'division',
        ['country'],
        ['total_revenue'],
        revenueFilters
      );

      console.log('[useGeographicDivisionRevenue] ✅ Revenue API response:', revenueData?.length, 'records');
      console.log('[useGeographicDivisionRevenue] Revenue sample:', revenueData?.[0]);

      // Fetch churn data (for customer count) - with country_code dimension
      const churnData = await fetchChurnMetrics(
        'overall', // Use overall level for country aggregation
        {
          extra_dimensions: ['country_code'],
          filters: churnFilters
        }
      );

      console.log('[useGeographicDivisionRevenue] ✅ Churn API response:', churnData?.length, 'records');
      console.log('[useGeographicDivisionRevenue] Churn sample:', churnData?.[0]);

      // Combine revenue and churn data by country_code
      console.log('[useGeographicDivisionRevenue] Combining data...');
      console.log('  Revenue records have country_code:', revenueData?.[0]?.country_code !== undefined);
      console.log('  Churn records have country_code:', churnData?.[0]?.country_code !== undefined);

      const combinedData = revenueData.map(revenueItem => {
        // Find matching churn data for this country
        const churnItem = churnData.find(c => c.country_code === revenueItem.country_code);

        const combined = {
          ...revenueItem,
          total_customer: churnItem?.total_customers || 0  // Get customer count from churn API
        };

        if (!churnItem) {
          console.warn(`[useGeographicDivisionRevenue] No churn data for country ${revenueItem.country_code}`);
        }

        return combined;
      });

      console.log('[useGeographicDivisionRevenue] ✅ Combined data:', {
        totalRecords: combinedData.length,
        recordsWithChurnData: combinedData.filter(r => r.total_customer > 0).length,
        sample: combinedData[0]
      });

      return combinedData;
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),
  });

  // Transform and process data
  const transformedData = useMemo(() => {
    console.log('[useGeographicDivisionRevenue] Transforming data:', {
      divisionName,
      apiDataLength: apiData?.length,
      isLoading,
      error: error?.message
    });

    if (!apiData || apiData.length === 0) {
      console.warn('[useGeographicDivisionRevenue] No API data available');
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

    console.log('[useGeographicDivisionRevenue] Processing', apiData.length, 'records');

    // Transform API response to CountryData format
    // Group and aggregate by country_code (handle duplicates)
    const countryMap = new Map<string, { code: string; name: string; customers: number; revenue: number }>();

    apiData
      .filter(item => item.country_code) // Only include records with country_code
      .forEach(item => {
        const code = item.country_code?.toUpperCase() || 'UNKNOWN';
        const name = countryNames[code] || item.country || code;
        const customers = item.total_customer || 0;
        const revenue = (item.total_revenue || 0) / 1000000; // Convert to Millions

        // Aggregate if country already exists
        if (countryMap.has(code)) {
          const existing = countryMap.get(code)!;
          existing.customers += customers;
          existing.revenue += revenue;
        } else {
          countryMap.set(code, { code, name, customers, revenue });
        }
      });

    console.log('[useGeographicDivisionRevenue] Aggregated to', countryMap.size, 'countries');

    // Convert to array and sort by revenue descending
    const countryDataList: CountryData[] = Array.from(countryMap.values())
      .map(item => ({
        ...item,
        rank: 0, // Will be assigned below
        color: '' // Will be assigned below
      }))
      .sort((a, b) => b.revenue - a.revenue); // Sort by revenue descending

    // Assign ranks and colors to top 5
    const topCountries = countryDataList.slice(0, 5).map((c, idx) => ({
      ...c,
      rank: idx + 1,
      color: (colors as any)[`rank${idx + 1}`]
    }));

    console.log('[useGeographicDivisionRevenue] Top countries:', topCountries.map(c => `${c.code}($${c.revenue}M)`).join(', '));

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

    console.log('[useGeographicDivisionRevenue] Transformation complete:', {
      topCountries: result.topCountries.length,
      otherCountries: result.otherCountries.length,
      totalCustomers: result.totalCustomers,
      totalRevenue: result.totalRevenue.toFixed(2)
    });

    return result;
  }, [apiData, isLoading, error]);

  return transformedData;
}
