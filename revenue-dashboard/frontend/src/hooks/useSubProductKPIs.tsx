import { useDiagnosticKPIs } from './useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useSubProductKPIs(subProductId?: string): KPICardProps[] {
    return useDiagnosticKPIs({
        subProductId,
        level: 'sub-product'
    });
}
