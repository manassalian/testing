import { useDiagnosticKPIs } from './useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useProductKPIs(mainProductName?: string): KPICardProps[] {
    return useDiagnosticKPIs({
        productId: mainProductName,
        level: 'product'
    });
}
