import { useDiagnosticKPIs } from './useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPICard';

interface UseBUKPIsParams {
    buId?: string | null;
}

export function useBUKPIs({ buId }: UseBUKPIsParams = {}): KPICardProps[] {
    return useDiagnosticKPIs({
        buId,
        level: 'bu'
    });
}
