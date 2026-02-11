import { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useProductKPIs(): KPICardProps[] {
    return useMemo(() => [
        {
            id: 'product-revenue',
            label: 'Product Revenue',
            value: '$2.8M',
            trend: '+15.2%',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald' as const
        },
        {
            id: 'product-churn',
            label: 'Product Churn Rate',
            value: '4.2%',
            trend: '-1.1%',
            trendUp: false,
            icon: Users,
            color: 'rose' as const
        },
        {
            id: 'product-tickets',
            label: 'Product Tickets',
            value: '342',
            trend: '-8.3%',
            trendUp: false,
            icon: Ticket,
            color: 'amber' as const
        },
        {
            id: 'product-resolution',
            label: 'Product Resolution Rate',
            value: '94.8%',
            trend: '+2.5%',
            trendUp: true,
            icon: CheckCircle,
            color: 'indigo' as const
        },
        {
            id: 'product-critical',
            label: 'Critical Risk Accounts',
            value: '12',
            trend: '-4',
            trendUp: false,
            icon: AlertTriangle,
            color: 'rose' as const
        },
        {
            id: 'product-health',
            label: 'Product Health Score',
            value: '87/100',
            trend: '+5',
            trendUp: true,
            icon: Activity,
            color: 'violet' as const
        }
    ], []);
}
