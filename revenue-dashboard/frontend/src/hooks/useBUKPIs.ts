import { useMemo } from 'react';
import { DollarSign, TrendingUp, CheckCircle, AlertTriangle, Ticket } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

/**
 * useBUKPIs - Business Unit-level KPI data hook
 * Returns KPI data for a specific Business Unit
 *
 * PRD Section 5.2: BU Dashboard Scorecards
 */

interface UseBUKPIsProps {
    buId?: string | null;
}

export const useBUKPIs = ({ buId }: UseBUKPIsProps): KPICardProps[] => {
    return useMemo(() => {
        // TODO: Replace with actual API call when ready
        // For now, returning mock data
        return [
            {
                id: 'total-revenue',
                label: 'Total Revenue',
                value: '$8.2M',
                trend: '+15.3% vs last month',
                trendUp: true,
                icon: DollarSign,
                color: 'emerald',
            },
            {
                id: 'avg-revenue',
                label: 'Average Revenue',
                value: '$156.4K',
                trend: '+8.7% vs last month',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo',
            },
            {
                id: 'ticket-resolution',
                label: 'Ticket Resolution %',
                value: '92.5%',
                trend: '+5.2% vs last month',
                trendUp: true,
                icon: CheckCircle,
                color: 'blue',
            },
            {
                id: 'churn-rate',
                label: 'Churn Rate',
                value: '4.8%',
                trend: '-0.9% vs last month',
                trendUp: false,
                icon: AlertTriangle,
                color: 'rose',
            },
            {
                id: 'support-tickets',
                label: 'Total Support Tickets',
                value: '1,247',
                trend: '+183 vs last month',
                trendUp: true,
                icon: Ticket,
                color: 'violet',
            },
        ];
    }, [buId]);
};
