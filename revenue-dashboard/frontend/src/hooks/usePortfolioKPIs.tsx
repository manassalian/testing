import { useDiagnosticKPIs } from './useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function usePortfolioKPIs(): KPICardProps[] {
    return useDiagnosticKPIs({ level: 'portfolio' });
}
