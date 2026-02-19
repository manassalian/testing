export interface CountryActivity {
    code: string;
    name: string;
    customers: number;
    revenue: number;
    avgRisk: number;
    healthyCount: number;
    atRiskCount: number;
    criticalCount: number;
}

export interface CustomerActivityMapResult {
    countries: CountryActivity[];
    totalCountries: number;
    totalCustomers: number;
    totalRevenue: number;
}

/**
 * Hook: useCustomerActivityMap
 * Chart: CustomerActivityMap / RegionDistribution
 * TODO: Replace with real API call when backend is ready.
 */
export const useCustomerActivityMap = (_customerId?: string): CustomerActivityMapResult => {
    return { countries: [], totalCountries: 0, totalCustomers: 0, totalRevenue: 0 };
};
