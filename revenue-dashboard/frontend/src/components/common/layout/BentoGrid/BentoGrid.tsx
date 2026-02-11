import React from 'react';
import { cn } from '@/utils/classnames';

/**
 * BentoGrid - Dynamic layout system for dashboard components
 *
 * FEATURES:
 * - Fixed component sizes (consistent across all stages)
 * - Dynamic layout based on available space
 * - Responsive grid system
 */

export type GridSize = 'small' | 'medium' | 'large' | 'wide' | 'tall' | 'full';

export interface BentoGridItemProps {
    id: string;
    size?: GridSize;
    children: React.ReactNode;
    className?: string;
}

export interface BentoGridProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Individual Bento Grid Item with predefined sizes
 */
export const BentoGridItem: React.FC<BentoGridItemProps> = ({
    size = 'medium',
    children,
    className
}) => {
    // Fixed size classes for consistency
    const sizeClasses = {
        small: 'lg:col-span-1 lg:row-span-1',    // 1x1
        medium: 'lg:col-span-2 lg:row-span-1',   // 2x1
        large: 'lg:col-span-2 lg:row-span-2',    // 2x2
        wide: 'lg:col-span-3 lg:row-span-1',     // 3x1
        tall: 'lg:col-span-1 lg:row-span-2',     // 1x2
        full: 'lg:col-span-4 lg:row-span-1',     // 4x1 (full width)
    };

    return (
        <div className={cn(
            'bg-white rounded-2xl border border-slate-200 shadow-sm p-6',
            'transition-all duration-300 hover:shadow-md',
            sizeClasses[size],
            className
        )}>
            {children}
        </div>
    );
};

/**
 * Main Bento Grid Container
 */
const BentoGrid: React.FC<BentoGridProps> = ({ children, className }) => {
    return (
        <div className={cn(
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
            'gap-6 auto-rows-[200px]', // Fixed row height for consistency
            'w-full',
            className
        )}>
            {children}
        </div>
    );
};

export default BentoGrid;
