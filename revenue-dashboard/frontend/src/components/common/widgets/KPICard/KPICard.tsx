import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/classnames';

/**
 * KPICard Component - Shared design across all stages
 * Only the content (data, chart) changes, not the design
 */

export interface KPICardProps {
    id: string;
    label: string;
    value: string;
    trend?: string;
    trendUp?: boolean;
    icon: LucideIcon;
    color?: 'emerald' | 'indigo' | 'blue' | 'rose' | 'amber' | 'violet';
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
        }
    };

    const theme = themes[color];

    return (
        <div
            className={cn(
                'relative rounded-2xl p-4 sm:p-5 transition-all duration-300 overflow-hidden border-2 shadow-sm hover:shadow-md',
                'min-h-[130px] sm:min-h-[145px]',
                theme.bg,
                theme.border,
                className
            )}
        >
            {/* Static Display - No Click Expansion */}
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-3 sm:mb-4">
                    <span className={cn(
                        'text-[10px] sm:text-xs font-bold uppercase tracking-wider leading-tight',
                        theme.label
                    )}>
                        {label}
                    </span>
                    <div className={cn('p-1.5 sm:p-2 rounded-lg flex-shrink-0', theme.icon)}>
                        <Icon size={16} className="sm:w-5 sm:h-5" />
                    </div>
                </div>

                <div className="flex flex-col gap-1 sm:gap-1.5">
                    <h3 className={cn(
                        'text-2xl sm:text-3xl font-black tracking-tight leading-tight',
                        theme.text
                    )}>
                        {value}
                    </h3>
                    {trend && (
                        <div className={cn(
                            'flex items-center gap-1 text-[10px] sm:text-xs font-bold',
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
                'absolute -bottom-3 sm:-bottom-4 -right-3 sm:-right-4 opacity-5 pointer-events-none',
                theme.text
            )}>
                <Icon size={60} className="sm:w-[75px] sm:h-[75px]" />
            </div>
        </div>
    );
};

export default KPICard;
