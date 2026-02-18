import React from 'react';
import { cn } from '@/utils/classnames';

/**
 * BENTO GRID SYSTEM v2.0
 *
 * UNIT-BASED SYSTEM:
 * - 1 unit = 150px height
 * - Grid is 12 columns wide
 * - Each component specifies: columns × rows
 *
 * Example: size="3x2" means:
 * - 3 columns wide (25% of screen)
 * - 2 units tall (300px)
 */

// ============================================
// AVAILABLE SIZES (Clear Reference)
// ============================================

export type BentoSize =
  // Small sizes (1-2 rows)
  | '1x1'  // Tiny square (1 col × 1 row = 200px)
  | '2x1'  // Small horizontal (2 cols × 1 row)
  | '3x1'  // Medium horizontal (3 cols × 1 row)
  | '4x1'  // Wide horizontal (4 cols × 1 row)
  | '6x1'  // Extra wide (6 cols × 1 row)
  | '12x1' // Full width, short (12 cols × 1 row)

  // Medium sizes (2 rows)
  | '1x2'  // Tall narrow (1 col × 2 rows = 400px)
  | '2x2'  // Medium square (2 cols × 2 rows)
  | '3x2'  // Medium rectangle (3 cols × 2 rows)
  | '4x2'  // Wide rectangle (4 cols × 2 rows)
  | '6x2'  // Extra wide rectangle (6 cols × 2 rows)
  | '12x2' // Full width, medium (12 cols × 2 rows)

  // Large sizes (3+ rows)
  | '2x3'  // Tall (2 cols × 3 rows = 600px)
  | '3x3'  // Large square (3 cols × 3 rows)
  | '4x3'  // Large rectangle (4 cols × 3 rows)
  | '6x3'  // Extra large (6 cols × 3 rows)
  | '12x3' // Full width, tall (12 cols × 3 rows)

  // Extra large (4 rows)
  | '3x4'  // Very tall (3 cols × 4 rows = 800px)
  | '4x4'  // Extra large square (4 cols × 4 rows)
  | '6x4'  // Massive (6 cols × 4 rows)
  | '8x1' | '8x2' | '8x3' | '8x4' // Added 8x sizes
  | '12x4' // Full width, extra tall (12 cols × 4 rows);

// ============================================
// SIZE MAPPING TO TAILWIND CLASSES
// ============================================

const SIZE_MAP: Record<BentoSize, { cols: string; rows: string; height: string }> = {
  // 1 row (150px)
  // Mobile: full width | Tablet: varies | Desktop: as specified
  '1x1': { cols: 'col-span-1 md:col-span-1 lg:col-span-1', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },
  '2x1': { cols: 'col-span-1 md:col-span-2 lg:col-span-2', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },
  '3x1': { cols: 'col-span-1 md:col-span-3 lg:col-span-3', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },
  '4x1': { cols: 'col-span-1 md:col-span-4 lg:col-span-4', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },
  '6x1': { cols: 'col-span-1 md:col-span-6 lg:col-span-6', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },
  '8x1': { cols: 'col-span-1 md:col-span-8 lg:col-span-8', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' }, // Added 8x1
  '12x1': { cols: 'col-span-1 md:col-span-6 lg:col-span-12', rows: 'row-span-1', height: 'min-h-[200px] md:min-h-[150px]' },

  // 2 rows (300px)
  '1x2': { cols: 'col-span-1 md:col-span-1 lg:col-span-1', rows: 'row-span-2', height: 'min-h-[300px]' },
  '2x2': { cols: 'col-span-1 md:col-span-2 lg:col-span-2', rows: 'row-span-2', height: 'min-h-[300px]' },
  '3x2': { cols: 'col-span-1 md:col-span-3 lg:col-span-3', rows: 'row-span-2', height: 'min-h-[300px]' },
  '4x2': { cols: 'col-span-1 md:col-span-3 lg:col-span-4', rows: 'row-span-2', height: 'min-h-[300px]' },
  '6x2': { cols: 'col-span-1 md:col-span-6 lg:col-span-6', rows: 'row-span-2', height: 'min-h-[300px]' },
  '8x2': { cols: 'col-span-1 md:col-span-8 lg:col-span-8', rows: 'row-span-2', height: 'min-h-[300px]' }, // Added 8x2
  '12x2': { cols: 'col-span-1 md:col-span-6 lg:col-span-12', rows: 'row-span-2', height: 'min-h-[300px]' },

  // 3 rows (450px)
  '2x3': { cols: 'col-span-1 md:col-span-2 lg:col-span-2', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' },
  '3x3': { cols: 'col-span-1 md:col-span-3 lg:col-span-3', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' },
  '4x3': { cols: 'col-span-1 md:col-span-3 lg:col-span-4', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' },
  '6x3': { cols: 'col-span-1 md:col-span-6 lg:col-span-6', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' },
  '8x3': { cols: 'col-span-1 md:col-span-8 lg:col-span-8', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' }, // Added 8x3
  '12x3': { cols: 'col-span-1 md:col-span-6 lg:col-span-12', rows: 'row-span-3', height: 'min-h-[400px] md:min-h-[450px]' },

  // 4 rows (600px)
  '3x4': { cols: 'col-span-1 md:col-span-3 lg:col-span-3', rows: 'row-span-4', height: 'min-h-[500px] md:min-h-[600px]' },
  '4x4': { cols: 'col-span-1 md:col-span-3 lg:col-span-4', rows: 'row-span-4', height: 'min-h-[500px] md:min-h-[600px]' },
  '6x4': { cols: 'col-span-1 md:col-span-6 lg:col-span-6', rows: 'row-span-4', height: 'min-h-[500px] md:min-h-[600px]' },
  '8x4': { cols: 'col-span-1 md:col-span-8 lg:col-span-8', rows: 'row-span-4', height: 'min-h-[500px] md:min-h-[600px]' }, // Added 8x4
  '12x4': { cols: 'col-span-1 md:col-span-6 lg:col-span-12', rows: 'row-span-4', height: 'min-h-[500px] md:min-h-[600px]' },
};

// ============================================
// COMPONENTS
// ============================================

export interface BentoGridItemProps {
  id?: string;
  size: BentoSize;
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
  headerAction?: React.ReactNode;
  showHeader?: boolean;
  noPadding?: boolean; // Allow components to handle their own padding
}

// ... (BentoGridProps interface remains unchanged)

export interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
  gap?: 'sm' | 'md' | 'lg';
}

/**
 * BentoGridItem - Individual grid cell
 *
 * @example
 * <BentoGridItem size="3x2" title="Revenue Chart">
 *   <YourComponent />
 * </BentoGridItem>
 */

export const BentoGridItem: React.FC<BentoGridItemProps> = ({
  size,
  children,
  className,
  title,
  description,
  headerAction,
  showHeader = false,
  noPadding = false,
}) => {
  const sizeClasses = SIZE_MAP[size];

  return (
    <div
      className={cn(
        'bg-white rounded-xl md:rounded-2xl border border-brand-100/60 shadow-sm',
        'transition-all duration-300 hover:shadow-md hover:border-brand-200/80',
        'overflow-hidden flex flex-col',
        'w-full', // Ensure full width within grid cell
        sizeClasses.cols,
        sizeClasses.rows,
        sizeClasses.height,
        className
      )}
    >
      {(showHeader || headerAction) && (title || description || headerAction) && (
        <div className="border-b border-brand-100/40 px-3 py-2 md:px-4 md:py-3 flex-shrink-0 bg-brand-100/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h3 className="text-xs md:text-sm font-bold text-brand-800 truncate">{title}</h3>
            )}
            {description && (
              <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 truncate">{description}</p>
            )}
          </div>
          {headerAction && (
            <div className="flex-shrink-0">
              {headerAction}
            </div>
          )}
        </div>
      )}
      <div className={cn(
        'flex-1 w-full min-h-0 overflow-hidden',
        !noPadding && 'p-3 md:p-4'
      )}>
        {children}
      </div>
    </div>
  );
};

/**
 * BentoGrid - Main grid container
 *
 * @example
 * <BentoGrid>
 *   <BentoGridItem size="3x2">...</BentoGridItem>
 *   <BentoGridItem size="6x1">...</BentoGridItem>
 * </BentoGrid>
 */
const BentoGrid: React.FC<BentoGridProps> = ({
  children,
  className,
  gap = 'md'
}) => {
  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-6',
    lg: 'gap-8',
  };

  return (
    <div
      className={cn(
        'grid w-full',
        'grid-cols-1 md:grid-cols-6 lg:grid-cols-12',
        'auto-rows-auto md:auto-rows-[150px]', // Mobile: auto height, Tablet+: 150px rows
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  );
};

export default BentoGrid;
