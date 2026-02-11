import React, { useState } from 'react';
import KPICard, { KPICardProps } from './KPICard';
import { cn } from '@/utils/classnames';

/**
 * KPIGrid - Dynamic grid layout for KPI cards
 * Automatically adjusts based on available space
 * Expanded cards take 50% width, others share remaining space
 */

interface KPIGridProps {
    kpis: KPICardProps[];
    className?: string;
}

const KPIGrid: React.FC<KPIGridProps> = ({ kpis, className }) => {
    const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

    const handleToggleExpand = (id: string) => {
        setExpandedCardId(expandedCardId === id ? null : id);
    };

    return (
        <div className={cn('flex gap-4 w-full mb-4', className)}>
            {kpis.map((kpi) => {
                const isThisExpanded = expandedCardId === kpi.id;

                return (
                    <KPICard
                        key={kpi.id}
                        {...kpi}
                        isExpanded={isThisExpanded}
                        onToggleExpand={handleToggleExpand}
                        className={isThisExpanded ? 'w-1/2 flex-shrink-0' : 'flex-1'}
                    />
                );
            })}
        </div>
    );
};

export default KPIGrid;
