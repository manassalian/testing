import React, { useState } from 'react';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/classnames';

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

export const KPICard: React.FC<KPICardProps> = ({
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
    const [internalExpanded, setInternalExpanded] = useState(false);
    const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

    const handleClick = () => {
        if (onToggleExpand) {
            onToggleExpand(id);
        } else {
            setInternalExpanded(!internalExpanded);
        }
        onClick?.();
    };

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
            onClick={handleClick}
            className={cn(
                'relative rounded-3xl p-3 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.23,1,0.4,1)] overflow-hidden group border-2 shadow-sm',
                theme.bg,
                theme.hover,
                theme.border,
                theme.hoverBorder,
                isExpanded && ['shadow-2xl', 'ring-4', theme.ring],
                !isExpanded && ['hover:-translate-y-1', 'hover:shadow-lg'],
                className
            )}
        >
            {!isExpanded && (
                <div className="relative z-10 flex flex-col justify-between min-h-[70px]">
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <span className={cn('text-[11px] font-black uppercase tracking-[0.2em] block mb-3', theme.label)}>
                                {label}
                            </span>
                            <h3 className={cn('text-3xl font-black tracking-tight', theme.text)}>
                                {value}
                            </h3>
                        </div>

                        <div className={cn(theme.icon, 'p-1.5 rounded-lg opacity-60 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300')}>
                            <ChevronRight size={16} />
                        </div>
                    </div>

                    <div className={cn('text-[10px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-60 transition-opacity duration-300 mt-2', theme.label)}>
                        Click to view details
                    </div>
                </div>
            )}

            {isExpanded && (
                <div className="relative z-10 flex flex-col h-full min-h-[300px] w-full">
                    <div className="flex justify-between items-start mb-4 w-full">
                        <div>
                            <span className={cn('text-[11px] font-black uppercase tracking-[0.2em] block mb-2', theme.label)}>
                                {label}
                            </span>
                            <div className="flex items-baseline gap-3">
                                <h3 className={cn('text-3xl font-black tracking-tight', theme.text)}>
                                    {value}
                                </h3>
                                {trend && (
                                    <div className={cn('flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg', theme.trend)}>
                                        {trendUp ? '↑' : '↓'} {trend}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className={cn('p-2 rounded-xl', theme.icon)}>
                            <Icon size={18} />
                        </div>
                    </div>

                    {chart && (
                        <div className="flex-1 mt-2 w-full">
                            <h4 className={cn('text-[10px] font-black uppercase tracking-widest mb-2', theme.label)}>
                                Historical Performance
                            </h4>
                            <div className="h-40 w-full">
                                {chart}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {!isExpanded && (
                <div className={cn('absolute -bottom-4 -right-4 opacity-5 pointer-events-none', theme.text)}>
                    <Icon size={80} />
                </div>
            )}
        </div>
    );
};
