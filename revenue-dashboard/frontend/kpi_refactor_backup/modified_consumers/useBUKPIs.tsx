import { useDiagnosticKPIs } from '@/hooks/kpi/useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPI/KPICard';

interface UseBUKPIsParams {
    buId?: string | null;
}

export function useBUKPIs({ buId }: UseBUKPIsParams = {}): KPICardProps[] {
    return useDiagnosticKPIs({
        buId,
        level: 'bu'
    });
}
