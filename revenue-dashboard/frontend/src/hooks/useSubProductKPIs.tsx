import { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useSubProductKPIs(): KPICardProps[] {
    return useMemo(() => [
        { id: 'sub-revenue', label: 'Sub-Product Revenue', value: '$890K', trend: '+12.1%', trendUp: true, icon: DollarSign, color: 'emerald' as const },
        { id: 'sub-churn', label: 'Sub-Product Churn Rate', value: '3.8%', trend: '-0.9%', trendUp: false, icon: Users, color: 'rose' as const },
        { id: 'sub-tickets', label: 'Sub-Product Tickets', value: '124', trend: '-6.2%', trendUp: false, icon: Ticket, color: 'amber' as const },
        { id: 'sub-resolution', label: 'Resolution Rate', value: '95.2%', trend: '+1.8%', trendUp: true, icon: CheckCircle, color: 'indigo' as const },
        { id: 'sub-critical', label: 'Critical Risk Count', value: '5', trend: '-3', trendUp: false, icon: AlertTriangle, color: 'rose' as const },
        { id: 'sub-arpu', label: 'Avg Revenue per Customer', value: '$12.4K', trend: '+5.3%', trendUp: true, icon: TrendingUp, color: 'violet' as const }
    ], []);
}
