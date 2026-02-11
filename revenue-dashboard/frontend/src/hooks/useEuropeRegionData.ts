import { useMemo } from 'react';

export interface CountryData {
    code: string;       // ISO 2-letter code
    name: string;       // Full country name
    customers: number;  // Customer count
    revenue: number;    // Revenue in millions
    rank?: number;      // 1-5 for top countries
    color: string;      // Hex color for map
}

export interface EuropeRegionData {
    topCountries: CountryData[];
    otherCountries: CountryData[];
    allCountries: CountryData[];
    totalCustomers: number;
    totalRevenue: number;
    getCountryByCode: (code: string) => CountryData | undefined;
}

/**
 * Custom Hook: useEuropeRegionData
 * Provides Europe region data with customers and revenue
 */
export function useEuropeRegionData(): EuropeRegionData {
    return useMemo(() => {
        // Blue gradient colors (dark to light)
        const colors = {
            rank1: '#1e40af', // Blue-800 - Darkest
            rank2: '#2563eb', // Blue-600
            rank3: '#3b82f6', // Blue-500
            rank4: '#60a5fa', // Blue-400
            rank5: '#93c5fd', // Blue-300
            others: '#bfdbfe', // Blue-200 - Lightest
            selected: '#1e3a8a' // Blue-900 - Selected "other"
        };

        // Top 5 countries
        const topCountries: CountryData[] = [
            { code: 'NO', name: 'Norway', customers: 68800, revenue: 45.2, rank: 1, color: colors.rank1 },
            { code: 'FI', name: 'Finland', customers: 18076, revenue: 12.3, rank: 2, color: colors.rank2 },
            { code: 'DK', name: 'Denmark', customers: 17755, revenue: 11.2, rank: 3, color: colors.rank3 },
            { code: 'PL', name: 'Poland', customers: 5974, revenue: 4.1, rank: 4, color: colors.rank4 },
            { code: 'SE', name: 'Sweden', customers: 3373, revenue: 2.2, rank: 5, color: colors.rank5 },
        ];

        // Other 18 countries (alphabetically)
        const otherCountries: CountryData[] = [
            { code: 'BE', name: 'Belgium', customers: 1200, revenue: 0.8, color: colors.others },
            { code: 'CH', name: 'Switzerland', customers: 980, revenue: 0.9, color: colors.others },
            { code: 'DE', name: 'Germany', customers: 2100, revenue: 1.5, color: colors.others },
            { code: 'EE', name: 'Estonia', customers: 450, revenue: 0.3, color: colors.others },
            { code: 'ES', name: 'Spain', customers: 1800, revenue: 1.2, color: colors.others },
            { code: 'FR', name: 'France', customers: 2200, revenue: 1.6, color: colors.others },
            { code: 'GB', name: 'United Kingdom', customers: 1900, revenue: 1.4, color: colors.others },
            { code: 'IE', name: 'Ireland', customers: 650, revenue: 0.5, color: colors.others },
            { code: 'IS', name: 'Iceland', customers: 320, revenue: 0.2, color: colors.others },
            { code: 'IT', name: 'Italy', customers: 1600, revenue: 1.1, color: colors.others },
            { code: 'LT', name: 'Lithuania', customers: 520, revenue: 0.4, color: colors.others },
            { code: 'LU', name: 'Luxembourg', customers: 280, revenue: 0.3, color: colors.others },
            { code: 'LV', name: 'Latvia', customers: 410, revenue: 0.3, color: colors.others },
            { code: 'NL', name: 'Netherlands', customers: 1500, revenue: 1.1, color: colors.others },
            { code: 'RO', name: 'Romania', customers: 890, revenue: 0.6, color: colors.others },
            { code: 'SI', name: 'Slovenia', customers: 340, revenue: 0.2, color: colors.others },
            { code: 'SJ', name: 'Svalbard & Jan Mayen', customers: 45, revenue: 0.05, color: colors.others },
            { code: 'SK', name: 'Slovakia', customers: 560, revenue: 0.4, color: colors.others },
        ];

        const allCountries = [...topCountries, ...otherCountries];

        const totalCustomers = allCountries.reduce((sum, c) => sum + c.customers, 0);
        const totalRevenue = allCountries.reduce((sum, c) => sum + c.revenue, 0);

        return {
            topCountries,
            otherCountries,
            allCountries,
            totalCustomers,
            totalRevenue,
            getCountryByCode: (code: string) => allCountries.find(c => c.code === code),
        };
    }, []);
}
