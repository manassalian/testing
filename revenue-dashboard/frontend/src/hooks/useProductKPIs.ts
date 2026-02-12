import { useMemo } from 'react';
import { DollarSign, TrendingUp, CheckCircle, AlertTriangle, Ticket } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

/**
 * useProductKPIs - Product-level KPI data hook
 * Returns KPI data for a specific product
 */
export const useProductKPIs = (productId?: string): KPICardProps[] => {
    return useMemo(() => {
        // TODO: Replace with actual API call when ready
        // For now, returning mock data
        return [
            {
                id: 'total-revenue',
                label: 'Total Revenue',
                value: '$2.4M',
                trend: '+18.2% vs last month',
                trendUp: true,
                icon: DollarSign,
                color: 'emerald',
            },
            {
                id: 'avg-revenue',
                label: 'Average Revenue',
                value: '$48.3K',
                trend: '+12.5% vs last month',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo',
            },
            {
                id: 'ticket-resolution',
                label: 'Ticket Resolution %',
                value: '87.2%',
                trend: '+3.8% vs last month',
                trendUp: true,
                icon: CheckCircle,
                color: 'blue',
            },
            {
                id: 'churn-rate',
                label: 'Churn Rate',
                value: '6.8%',
                trend: '-1.2% vs last month',
                trendUp: false,
                icon: AlertTriangle,
                color: 'rose',
            },
            {
                id: 'support-tickets',
                label: 'Total Support Tickets',
                value: '284',
                trend: '+42 vs last month',
                trendUp: true,
                icon: Ticket,
                color: 'violet',
            },
        ];
    }, [productId]);
};
