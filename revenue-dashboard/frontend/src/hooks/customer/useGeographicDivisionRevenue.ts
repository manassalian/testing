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
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { fetchGeographicCustomerReport, type GeographicReportRequest } from '@/services/geography';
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

      const revenueFilters: any = toRevenueFilter(dateRange);
      revenueFilters.division_name = [divisionName];

      const revenueData = await fetchRevenueMetrics(
        'division',
        ['country'],
        ['total_revenue'],
        revenueFilters
      );

      // Build request for geographic customer count API
      const geoRequest: GeographicReportRequest = {
        group_by: 'country',
        division: divisionName,
        ...(dateRange.startMonth && dateRange.endMonth ? {
          month_from: dateRange.startMonth,
          month_to: dateRange.endMonth,
        } : {}),
      };
      const geoData = await fetchGeographicCustomerReport(geoRequest);

      const combinedData = revenueData.map(revenueItem => {
        const geoItem = geoData.find(g =>
          (g.Customer_Country_Code || '').toUpperCase() === (revenueItem.country_code || '').toUpperCase()
        );
        return {
          ...revenueItem,
          total_customer: geoItem?.customer_count || 0,
        };
      });

      return combinedData;
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),
  });

  const transformedData = useMemo(() => {
    if (!apiData || apiData.length === 0) {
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

    const countryMap = new Map<string, { code: string; name: string; customers: number; revenue: number }>();

    apiData
      .filter(item => item.country_code)
      .forEach(item => {
        const code = item.country_code?.toUpperCase() || 'UNKNOWN';
        const name = countryNames[code] || item.country || code;
        const customers = item.total_customer || 0;
        const revenue = item.total_revenue || 0; // Raw value - formatCurrency handles M/K conversion

        if (countryMap.has(code)) {
          const existing = countryMap.get(code)!;
          existing.customers += customers;
          existing.revenue += revenue;
        } else {
          countryMap.set(code, { code, name, customers, revenue });
        }
      });

    const countryDataList: CountryData[] = Array.from(countryMap.values())
      .map(item => ({
        ...item,
        rank: 0,
        color: ''
      }))
      .sort((a, b) => b.revenue - a.revenue);

    const topCountries = countryDataList.slice(0, 5).map((c, idx) => ({
      ...c,
      rank: idx + 1,
      color: (colors as any)[`rank${idx + 1}`]
    }));

    const otherCountries = countryDataList.slice(5).map(c => ({
      ...c,
      color: colors.others
    })).sort((a, b) => a.name.localeCompare(b.name));

    const allCountries = [...topCountries, ...otherCountries];

    return {
      topCountries,
      otherCountries,
      allCountries,
      totalCustomers: allCountries.reduce((s, c) => s + c.customers, 0),
      totalRevenue: allCountries.reduce((s, c) => s + c.revenue, 0),
      isLoading,
      error,
      getCountryByCode: (code: string) => allCountries.find(c => c.code === code)
    };
  }, [apiData, isLoading, error]);

  return transformedData;
}
