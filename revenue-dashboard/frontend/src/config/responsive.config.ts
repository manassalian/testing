/**
 * Responsive Design Configuration
 * Central place to maintain all responsive sizes, spacing, and breakpoints
 */

export const RESPONSIVE_CONFIG = {
  // Container Spacing
  container: {
    padding: {
      mobile: 'px-4 py-4',
      desktop: 'lg:px-6 lg:py-8',
    },
    spacing: {
      mobile: 'space-y-4',
      desktop: 'lg:space-y-8',
    },
    maxWidth: 'max-w-[2500px]',
  },

  // Header Section
  header: {
    title: {
      size: 'text-xl sm:text-2xl lg:text-3xl',
      weight: 'font-semibold',
    },
    description: {
      size: 'text-xs sm:text-sm lg:text-base',
      weight: 'font-medium',
    },
    padding: {
      mobile: 'pb-2',
      desktop: 'lg:pb-3',
    },
    spacing: {
      mobile: 'space-y-0.5',
      desktop: 'lg:space-y-1',
    },
    gap: {
      mobile: 'gap-2',
      desktop: 'lg:gap-3',
    },
  },

  // KPI Cards
  kpi: {
    container: {
      height: 'min-h-[70px] sm:min-h-[85px] lg:min-h-[100px]',
      padding: 'p-2 sm:p-2.5 lg:p-4',
    },
    grid: {
      gap: 'gap-2 sm:gap-2.5 lg:gap-3',
      margin: 'mb-3 lg:mb-4',
      cols: 'grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
    },
    label: {
      size: 'text-[7px] sm:text-[9px] lg:text-[10px]',
      weight: 'font-semibold',
    },
    value: {
      size: 'text-base sm:text-xl lg:text-2xl',
      weight: 'font-semibold',
    },
    trend: {
      size: 'text-[7px] sm:text-[9px] lg:text-[10px]',
    },
    icon: {
      container: 'p-0.5 sm:p-1 lg:p-1.5',
      size: 'w-[10px] h-[10px] sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4',
    },
    decorative: {
      size: 'w-[35px] h-[35px] sm:w-[50px] sm:h-[50px] lg:w-[60px] lg:h-[60px]',
    },
  },

  // Chart Containers
  charts: {
    // Row 1: Full Width Chart (Revenue)
    row1: {
      container: {
        height: 'min-h-[300px] lg:min-h-[650px]',
        padding: 'p-4 lg:p-8',
      },
      chart: {
        height: 'h-[220px] lg:h-[560px]',
      },
    },
    // Row 2: Three Column Charts
    row2: {
      container: {
        height: 'min-h-[300px] lg:min-h-[650px]',
        padding: 'p-4 lg:p-8',
      },
      chart: {
        height: 'h-[220px] lg:h-[560px]',
      },
    },
    // Row 3: Two Column Charts (Map + Tickets)
    row3: {
      container: {
        height: 'min-h-[320px] lg:min-h-[700px]',
        padding: 'p-4 lg:p-8',
      },
      chart: {
        height: 'h-[240px] lg:h-[610px]',
      },
    },
    // Chart Header/Title
    header: {
      title: {
        size: 'text-base lg:text-xl',
        weight: 'font-semibold',
      },
      description: {
        size: 'text-xs lg:text-base',
      },
      padding: {
        mobile: 'pb-3 mb-4',
        desktop: 'lg:pb-4 lg:mb-5',
      },
    },
    // Grid Layout
    grid: {
      spacing: {
        mobile: 'space-y-4',
        desktop: 'lg:space-y-6',
      },
      gap: {
        mobile: 'gap-4',
        desktop: 'lg:gap-6',
      },
      cols: {
        row1: 'grid-cols-1', // Full width
        row2: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
        row3: 'grid-cols-1 lg:grid-cols-2',
      },
    },
  },

  // Chart Internal Styles (for Recharts components)
  chartStyles: {
    axis: {
      fontSize: 14,
      fontWeight: 600,
      fill: '#64748b',
      strokeWidth: 2,
      fontFamily: 'Satoshi, sans-serif',
    },
    tooltip: {
      fontSize: '14px',
      padding: '12px 16px',
      borderRadius: '12px',
      fontFamily: 'Satoshi, sans-serif',
    },
    legend: {
      fontSize: '14px',
      fontWeight: 600,
      paddingTop: '15px',
      iconSize: 10,
      fontFamily: 'Satoshi, sans-serif',
    },
  },

  // Sidebar Configuration
  sidebar: {
    width: {
      expanded: 'w-[308px]',
      collapsed: 'w-[100px]',
      mobile: 'w-0 lg:w-[100px] xl:w-[308px]', // Hidden on mobile, collapsed on LG, expanded on XL
    },
    transition: 'transition-all duration-500 ease-in-out',
    borderRadius: {
      expanded: 'rounded-3xl',
      collapsed: 'rounded-2xl',
    },
  },

  // Breakpoint Reference (Tailwind defaults)
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;

/**
 * Helper function to get combined class names for common patterns
 */
export const getResponsiveClasses = {
  container: () =>
    `${RESPONSIVE_CONFIG.container.padding.mobile} ${RESPONSIVE_CONFIG.container.padding.desktop} ${RESPONSIVE_CONFIG.container.spacing.mobile} ${RESPONSIVE_CONFIG.container.spacing.desktop}`,

  chartContainer: (row: 'row1' | 'row2' | 'row3') =>
    `bg-white rounded-2xl border border-slate-200 shadow-sm ${RESPONSIVE_CONFIG.charts[row].container.padding} ${RESPONSIVE_CONFIG.charts[row].container.height}`,

  chartHeader: () =>
    `border-b border-slate-100 ${RESPONSIVE_CONFIG.charts.header.padding.mobile} ${RESPONSIVE_CONFIG.charts.header.padding.desktop}`,

  chartTitle: () =>
    `${RESPONSIVE_CONFIG.charts.header.title.size} ${RESPONSIVE_CONFIG.charts.header.title.weight} text-slate-800`,

  chartDescription: () =>
    `${RESPONSIVE_CONFIG.charts.header.description.size} text-slate-500 mt-1`,
};
