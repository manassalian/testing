import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_CUSTOMER } from '@mocks/data/dimensions';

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
    getCountryByCode: (code: string) => CountryData | undefined;
}

const countryNames: Record<string, string> = {
    'NO': 'Norway', 'FI': 'Finland', 'DK': 'Denmark', 'Pl': 'Poland', 'SE': 'Sweden', 'PL': 'Poland',
    'BE': 'Belgium', 'CH': 'Switzerland', 'DE': 'Germany', 'EE': 'Estonia', 'ES': 'Spain',
    'FR': 'France', 'GB': 'United Kingdom', 'IE': 'Ireland', 'IS': 'Iceland', 'IT': 'Italy',
    'LT': 'Lithuania', 'LU': 'Luxembourg', 'LV': 'Latvia', 'NL': 'Netherlands', 'RO': 'Romania',
    'SI': 'Slovenia', 'SJ': 'Svalbard & Jan Mayen', 'SK': 'Slovakia', 'AT': 'Austria',
    'UK': 'United Kingdom' // Alias
};

export function useEuropeRegionData(): EuropeRegionData {
    return useMemo(() => {
        // 1. Aggregate Revenue & Customers by Country Code
        const countryStats = new Map<string, { revenue: number; customers: Set<number> }>();
        const customerCountryMap = new Map<number, string>();

        DIM_CUSTOMER.forEach(c => customerCountryMap.set(c.Customer_Key, c.Country_Code));

        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            const countryCode = customerCountryMap.get(r.Customer_Key) || 'Unknown';
            if (!countryStats.has(countryCode)) {
                countryStats.set(countryCode, { revenue: 0, customers: new Set() });
            }
            const stats = countryStats.get(countryCode)!;
            stats.revenue += r.Revenue_Amount;
            stats.customers.add(r.Customer_Key);
        });

        // 2. Convert to Array and Sort
        const allData = Array.from(countryStats.entries())
            .map(([code, stats]) => ({
                code,
                name: countryNames[code] || code,
                customers: stats.customers.size,
                revenue: stats.revenue / 1000000, // Convert to Millions
                rank: 0, // Placeholder
                color: '' // Placeholder
            }))
            .sort((a, b) => b.revenue - a.revenue);

        // 3. Assign Ranks and Colors
        const colors = {
            rank1: '#1e40af',
            rank2: '#2563eb',
            rank3: '#3b82f6',
            rank4: '#60a5fa',
            rank5: '#93c5fd',
            others: '#bfdbfe',
            selected: '#1e3a8a'
        };

        // Top 5
        const topCountries = allData.slice(0, 5).map((c, idx) => ({
            ...c,
            rank: idx + 1,
            color: (colors as any)[`rank${idx + 1}`]
        }));

        // Others
        const otherCountries = allData.slice(5).map(c => ({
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
            getCountryByCode: (code: string) => allCountries.find(c => c.code === code)
        };
    }, []);
}
