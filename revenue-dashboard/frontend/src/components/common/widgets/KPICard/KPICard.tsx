import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

/**
 * KPICard Component - Shared design across all stages
 * Only the content (data, chart) changes, not the design
 */

export interface KPICardProps {
    id: string;
    label: string;
    value: React.ReactNode;
    trend?: string;
    trendUp?: boolean;
    icon: LucideIcon;
    color?: 'emerald' | 'indigo' | 'blue' | 'rose' | 'amber' | 'violet' | 'cyan';
    chart?: React.ReactNode;
    onClick?: () => void;
    className?: string;
    isExpanded?: boolean;
    onToggleExpand?: (id: string) => void;
}

const KPICard: React.FC<KPICardProps> = ({
    id,
    label,
    value,
    trend,
    trendUp = true,
    icon: Icon,
    color = 'indigo',
    chart,
    onClick,
    className,
    isExpanded: controlledExpanded,
    onToggleExpand
}) => {
    // KPIs are now static - no expansion allowed (as per PRD requirements)
    const isExpanded = false;

    // Global theme configuration
    const themes = {
        emerald: {
            bg: 'bg-emerald-50/50',
            hover: 'hover:bg-emerald-50',
            border: 'border-emerald-100',
            hoverBorder: 'hover:border-emerald-200',
            text: 'text-emerald-700',
            label: 'text-emerald-600/70',
            icon: 'bg-emerald-100/50 text-emerald-700',
            ring: 'ring-emerald-100',
            trend: 'bg-emerald-100/50 text-emerald-700'
        },
        indigo: {
            bg: 'bg-indigo-50/50',
            hover: 'hover:bg-indigo-50',
            border: 'border-indigo-100',
            hoverBorder: 'hover:border-indigo-200',
            text: 'text-indigo-700',
            label: 'text-indigo-600/70',
            icon: 'bg-indigo-100/50 text-indigo-700',
            ring: 'ring-indigo-100',
            trend: 'bg-indigo-100/50 text-indigo-700'
        },
        blue: {
            bg: 'bg-sky-50/50',
            hover: 'hover:bg-sky-50',
            border: 'border-sky-100',
            hoverBorder: 'hover:border-sky-200',
            text: 'text-sky-700',
            label: 'text-sky-600/70',
            icon: 'bg-sky-100/50 text-sky-700',
            ring: 'ring-sky-100',
            trend: 'bg-sky-100/50 text-sky-700'
        },
        rose: {
            bg: 'bg-rose-50/50',
            hover: 'hover:bg-rose-50',
            border: 'border-rose-100',
            hoverBorder: 'hover:border-rose-200',
            text: 'text-rose-700',
            label: 'text-rose-600/70',
            icon: 'bg-rose-100/50 text-rose-700',
            ring: 'ring-rose-100',
            trend: 'bg-rose-100/50 text-rose-700'
        },
        amber: {
            bg: 'bg-amber-50/50',
            hover: 'hover:bg-amber-50',
            border: 'border-amber-100',
            hoverBorder: 'hover:border-amber-200',
            text: 'text-amber-700',
            label: 'text-amber-600/70',
            icon: 'bg-amber-100/50 text-amber-700',
            ring: 'ring-amber-100',
            trend: 'bg-amber-100/50 text-amber-700'
        },
        violet: {
            bg: 'bg-violet-50/50',
            hover: 'hover:bg-violet-50',
            border: 'border-violet-100',
            hoverBorder: 'hover:border-violet-200',
            text: 'text-violet-700',
            label: 'text-violet-600/70',
            icon: 'bg-violet-100/50 text-violet-700',
            ring: 'ring-violet-100',
            trend: 'bg-violet-100/50 text-violet-700'
        },
        cyan: {
            bg: 'bg-cyan-50/50',
            hover: 'hover:bg-cyan-50',
            border: 'border-cyan-100',
            hoverBorder: 'hover:border-cyan-200',
            text: 'text-cyan-700',
            label: 'text-cyan-600/70',
            icon: 'bg-cyan-100/50 text-cyan-700',
            ring: 'ring-cyan-100',
            trend: 'bg-cyan-100/50 text-cyan-700'
        }
    };

    const theme = themes[color];

    return (
        <div
            className={cn(
                'relative rounded-2xl transition-all duration-300 overflow-hidden border-2 shadow-sm hover:shadow-md',
                RESPONSIVE_CONFIG.kpi.container.padding,
                RESPONSIVE_CONFIG.kpi.container.height,
                theme.bg,
                theme.border,
                className
            )}
        >
            {/* Static Display - No Click Expansion */}
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-2 sm:mb-3 lg:mb-4">
                    <span className={cn(
                        RESPONSIVE_CONFIG.kpi.label.size,
                        RESPONSIVE_CONFIG.kpi.label.weight,
                        'uppercase tracking-wider leading-tight',
                        theme.label
                    )}>
                        {label}
                    </span>
                    <div className={cn(RESPONSIVE_CONFIG.kpi.icon.container, 'rounded-lg flex-shrink-0', theme.icon)}>
                        <Icon className={RESPONSIVE_CONFIG.kpi.icon.size} />
                    </div>
                </div>

                <div className="flex flex-col gap-0.5 sm:gap-1 lg:gap-1.5">
                    <h3 className={cn(
                        RESPONSIVE_CONFIG.kpi.value.size,
                        RESPONSIVE_CONFIG.kpi.value.weight,
                        'tracking-tight leading-tight',
                        theme.text
                    )}>
                        {value}
                    </h3>
                    {trend && (
                        <div className={cn(
                            'flex items-center gap-1',
                            RESPONSIVE_CONFIG.kpi.trend.size,
                            'font-bold',
                            theme.label
                        )}>
                            <span className={trendUp ? 'text-emerald-600' : 'text-rose-600'}>
                                {trendUp ? '↑' : '↓'}
                            </span>
                            <span className="truncate">{trend}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Decorative background icon */}
            <div className={cn(
                'absolute -bottom-2 sm:-bottom-3 lg:-bottom-5 -right-2 sm:-right-3 lg:-right-5 opacity-5 pointer-events-none',
                theme.text
            )}>
                <Icon className={RESPONSIVE_CONFIG.kpi.decorative.size} />
            </div>
        </div>
    );
};

export default KPICard;
