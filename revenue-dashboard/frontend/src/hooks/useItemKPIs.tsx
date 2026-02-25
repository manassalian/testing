import { useDiagnosticKPIs } from './useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useItemKPIs(itemProductName?: string | null): KPICardProps[] {
    return useDiagnosticKPIs({
        itemProductName,
        level: 'item'
    });
}
