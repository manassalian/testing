import React from 'react';
import KPICard, { KPICardProps } from './KPICard';
import { cn } from '@/utils/classnames';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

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
        <div
            className={cn(
                'grid w-full',
                RESPONSIVE_CONFIG.kpi.grid.gap,
                RESPONSIVE_CONFIG.kpi.grid.margin,
                // Removed static cols config to support dynamic sizing
                className
            )}
            style={{
                gridTemplateColumns: `repeat(${kpis.length}, minmax(0, 1fr))`
            }}
        >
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
