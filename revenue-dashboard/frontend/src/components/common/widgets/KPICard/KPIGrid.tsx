import React from 'react';
import KPICard, { KPICardProps } from './KPICard';
import { cn } from '@/utils/classnames';

/**
 * KPIGrid - Static grid layout for KPI cards
 * No expansion - all cards are static display only (as per PRD requirements)
 */

interface KPIGridProps {
    kpis: KPICardProps[];
    className?: string;
}

const KPIGrid: React.FC<KPIGridProps> = ({ kpis, className }) => {
    return (
        <div className={cn(
            'grid gap-4 sm:gap-5 w-full mb-8',
            // Responsive columns: 1 on xs, 2 on sm, 3 on md, 5 on lg+
            'grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
            className
        )}>
            {kpis.map((kpi) => (
                <KPICard
                    key={kpi.id}
                    {...kpi}
                    isExpanded={false}
                    onToggleExpand={undefined}
                />
            ))}
        </div>
    );
};

export default KPIGrid;
