import { useMemo } from 'react';
import { HIERARCHY_DATA } from '@/config/hierarchy';

interface BusinessUnitStats {
    revenue: string;
    growth: string;
    risk: string;
    products: number;
}

interface BusinessUnit {
    id: string;
    name: string;
    products: any[];
    stats: BusinessUnitStats;
}

/**
 * Custom hook for business units data
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['business-units'],
 *   queryFn: () => api.getBusinessUnits()
 * });
 */
export const useBusinessUnits = (): BusinessUnit[] => {
    const BU_STATS_MOCK = useMemo(() => ({
        'bu-construction': { revenue: '12.4M', growth: '+4.2%', risk: 'Low', products: 8 },
        'bu-energy': { revenue: '28.1M', growth: '+12.5%', risk: 'Medium', products: 12 },
        'bu-healthcare': { revenue: '45.8M', growth: '-2.1%', risk: 'High', products: 19 },
        'bu-fm': { revenue: '18.2M', growth: '+8.3%', risk: 'Low', products: 10 },
    }), []);

    return useMemo(() =>
        HIERARCHY_DATA.map((bu) => ({
            ...bu,
            stats: BU_STATS_MOCK[bu.id as keyof typeof BU_STATS_MOCK] || {
                revenue: '0',
                growth: '0%',
                risk: 'None',
                products: 0
            }
        })),
        [BU_STATS_MOCK]
    );
};
