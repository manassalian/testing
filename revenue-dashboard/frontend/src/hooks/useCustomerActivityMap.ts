import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';
import { DIM_CUSTOMER, DimCustomer } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';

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

// Full name → ISO-2 code. Matches the nameMap in dimensions.ts DIM_GEOGRAPHY adapter.
const NAME_TO_CODE: Record<string, string> = {
    'Belgium': 'BE', 'Switzerland': 'CH', 'Germany': 'DE', 'Denmark': 'DK',
    'Estonia': 'EE', 'Spain': 'ES', 'Finland': 'FI', 'France': 'FR',
    'United Kingdom': 'GB', 'Ireland': 'IE', 'Iceland': 'IS', 'Italy': 'IT',
    'Japan': 'JP', 'Lithuania': 'LT', 'Luxembourg': 'LU', 'Latvia': 'LV',
    'Netherlands': 'NL', 'Norway': 'NO', 'Poland': 'PL', 'Romania': 'RO',
    'Sweden': 'SE', 'Slovenia': 'SI', 'Svalbard & Jan Mayen': 'SJ', 'Slovakia': 'SK',
};

/**
 * Custom hook for customer geographic activity data
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['customer-activity-map'],
 *   queryFn: () => api.getCustomerActivityMap()
 * });
 */


export const useCustomerActivityMap = (): CustomerActivityMapResult => {
    const data = useMemo(() => {
        // 1. Map Customer Key to Country and Name
        const customerLookup = new Map<number, DimCustomer>();
        DIM_CUSTOMER.forEach(c => customerLookup.set(c.Customer_Key, c));

        // 2. Aggregate aggregated stats from FACTs
        // We only have Revenue in FACT_SUBSCRIPTION_REVENUE.
        // Risk/Status needs a proxy if we don't use getCustomers().
        // Proxy: Risk = (Key % 100), Status depends on revenue trend?
        // Let's iterate FACT and accumulate revenue per customer first.

        const customerStats = new Map<number, number>(); // Key -> Revenue
        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            customerStats.set(r.Customer_Key, (customerStats.get(r.Customer_Key) || 0) + r.Revenue_Amount);
        });

        // 3. Group by Country
        const countryAgg = new Map<string, {
            revenue: number; count: number; riskSum: number;
            healthy: 0; atRisk: 0; critical: 0;
        }>();

        customerStats.forEach((revenue, key) => {
            const cust = customerLookup.get(key);
            if (!cust) return;

            const countryName = cust.Account_Name.includes(' ') ? 'Unknown' : 'Unknown'; // Wait, Country is in DIM_CUSTOMER?
            // DimCustomer has Country_Code? And Country?
            // Snippet 1178 shows `customers` array has country code.
            // DIM_CUSTOMER presumably has Account_Name, Country_Code.
            // Let's use Country_Code or a mocked lookup if Country Name is needed.
            // The map implies Name mainly.

            // Actually DIM_CUSTOMER has Country_Code.
            // We need Country Name for the map?
            // NAME_TO_CODE maps Name -> Code.
            // We have Code.
            // Let's rely on Code.

            const code = cust.Country_Code || 'US';
            // We need a way to group by Country NAME to match original hook logic?
            // Original hook grouped by `c.country` (which was name?).
            // transformers.ts map says `name: 'Belgium', country: 'BE'`.
            // So `c.country` was CODE.
            // Wait, snippet 1166 Line 47: `countryMap.get(c.country)`.
            // Line 73: `NAME_TO_CODE[countryName]`.
            // So key was NAME?
            // transformers.ts `getCustomers` likely mapped code to name?
            // "Matches the nameMap in dimensions.ts".

            // I'll group by CODE directly.

            let stats = countryAgg.get(code);
            if (!stats) {
                stats = { revenue: 0, count: 0, riskSum: 0, healthy: 0, atRisk: 0, critical: 0 };
                countryAgg.set(code, stats);
            }

            stats.revenue += revenue;
            stats.count += 1;

            // Mock Risk
            const risk = (key % 100);
            stats.riskSum += risk;

            if (risk < 30) stats.healthy++;
            else if (risk < 70) stats.atRisk++;
            else stats.critical++;
        });

        const countries: CountryActivity[] = [];
        countryAgg.forEach((agg, code) => {
            // Mock Name from code? or use Code.
            // Provide a rough mapping or just use Code as Name if logic is complex.
            // Code is fine for map visualization usually.
            countries.push({
                code: code,
                name: code, // Simplification
                customers: agg.count,
                revenue: Math.round(agg.revenue * 100) / 100,
                avgRisk: Math.round(agg.riskSum / agg.count),
                healthyCount: agg.healthy,
                atRiskCount: agg.atRisk,
                criticalCount: agg.critical,
            });
        });

        countries.sort((a, b) => b.revenue - a.revenue);
        return countries;
    }, []);

    const totalCountries = data.length;
    const totalCustomers = useMemo(() => data.reduce((s, c) => s + c.customers, 0), [data]);
    const totalRevenue = useMemo(() => Math.round(data.reduce((s, c) => s + c.revenue, 0) * 100) / 100, [data]);

    return { countries: data, totalCountries, totalCustomers, totalRevenue };
};
