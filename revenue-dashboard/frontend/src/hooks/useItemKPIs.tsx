import { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useItemKPIs(): KPICardProps[] {
    return useMemo(() => [
        { id: 'item-revenue', label: 'Item Revenue', value: '$890K', trend: '+8.2%', trendUp: true, icon: DollarSign, color: 'emerald' as const },
        { id: 'item-churn', label: 'Item Churn Rate', value: '2.8%', trend: '-0.5%', trendUp: false, icon: Users, color: 'rose' as const },
        { id: 'item-tickets', label: 'Item Tickets', value: '124', trend: '-12%', trendUp: false, icon: Ticket, color: 'amber' as const },
        { id: 'item-resolution', label: 'Resolution Rate', value: '94%', trend: '+3%', trendUp: true, icon: CheckCircle, color: 'indigo' as const },
        { id: 'item-risk', label: 'At-Risk Customers', value: '8', trend: '-2', trendUp: false, icon: AlertTriangle, color: 'rose' as const },
        { id: 'item-arpu', label: 'Avg Revenue per Customer', value: '$12.4K', trend: '+5.2%', trendUp: true, icon: TrendingUp, color: 'blue' as const }
    ], []);
}
