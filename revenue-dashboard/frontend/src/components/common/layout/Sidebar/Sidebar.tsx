import React, { useEffect } from 'react';
import { Compass, PanelLeftClose, PanelLeftOpen, Users, ChevronRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/classnames';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';
import ChurnDefinitionButton from '@/components/common/widgets/ChurnDefinitionButton/ChurnDefinitionButton';
import RiskDefinitionButton from '@/components/common/widgets/RiskDefinitionButton/RiskDefinitionButton';

/**
 * --- Constants ---
 * Using semi-transparent RGBA for glassmorphism
 */
const COLORS = {
    sidebarBg: "bg-white", // Clean white background
    activeBg: "bg-brand-50 text-brand-700",
    hoverBg: "hover:bg-slate-50",
    textActive: "text-brand-700 font-semibold",
    textInactive: "text-slate-500 font-medium",
    textPrimary: "text-slate-900",
    border: "border-slate-100",
} as const;

interface NavItemProps {
    icon: React.ElementType;
    label: string;
    active: boolean;
    onHeaderClick: () => void;
    isCollapsed: boolean;
    children?: React.ReactNode;
    isExpanded: boolean;
    hasChildren?: boolean;
}

/**
 * NavItem Component
 * Enhanced with accordion behavior, arrow indicators, and smooth animations.
 */
const NavItem: React.FC<NavItemProps> = ({
    icon: Icon,
    label,
    active,
    onHeaderClick,
    isCollapsed,
    children,
    isExpanded,
    hasChildren = false
}) => (
    <div className="px-2 sm:px-3 mb-1.5 sm:mb-2 relative group">
        <button
            type="button"
            onClick={onHeaderClick}
            aria-current={active ? 'page' : undefined}
            className={cn(
                'w-full flex items-center transition-all duration-200 ease-in-out rounded-lg py-5 px-4 text-2xl group',
                active
                    ? `${COLORS.activeBg}`
                    : `${COLORS.textInactive} ${COLORS.hoverBg} hover:${COLORS.textPrimary}`,
                isCollapsed ? "justify-center px-0 shadow-sm hover:shadow-md" : ""
            )}
        >
            <div className={cn(
                "flex items-center justify-center shrink-0 transition-colors duration-200",
                isCollapsed ? "w-12 h-12" : "w-8 h-8",
                active ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"
            )}>
                <Icon size={30} strokeWidth={2} />
            </div>

            {/* Label Container - Smooth Collapse */}
            <div className={cn(
                "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                isCollapsed
                    ? "w-0 opacity-0 translate-x-[-10px]"
                    : "w-auto opacity-100 translate-x-0 ml-3 sm:ml-4"
            )}>
                <span className="block font-semibold truncate">{label}</span>
            </div>

            {/* Chevron Arrow - Accordion Indicator */}
            {!isCollapsed && hasChildren && (
                <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="ml-auto shrink-0"
                >
                    <ChevronRight
                        size={20}
                        className={active ? 'text-brand-500' : 'text-slate-400'}
                    />
                </motion.div>
            )}
        </button>

        {/* Tooltip for Collapsed State */}
        {isCollapsed && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-slate-700 text-slate-50 text-[10px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                {label}
            </div>
        )}

        {/* Children (Accordion Content) - Smooth Height Animation */}
        <AnimatePresence initial={false}>
            {isExpanded && !isCollapsed && children && (
                <motion.div
                    key="accordion-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                >
                    <div className="mt-0.5 ml-1 pl-3 border-l-2 border-slate-100/60 py-1">
                        {children}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

interface SidebarProps {
    activeView: 'portfolio' | 'drilldown' | 'customer';
    onViewChange: (view: 'portfolio' | 'drilldown' | 'customer') => void;
    drillDownSelectors?: React.ReactNode;
}

/**
 * Sidebar Component
 * Overhauled to remove complex curves, simplified to "straight" active states.
 * Follows best practices for a11y and clean structure.
 */
const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, drillDownSelectors }) => {
    const [isCollapsed, setIsCollapsed] = React.useState(() => {
        const saved = localStorage.getItem('sidebar-collapsed');
        return saved ? JSON.parse(saved) : false;
    });

    const [expandedSection, setExpandedSection] = React.useState<string | null>(() => {
        return localStorage.getItem('sidebar-expanded-section') || null;
    });

    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', JSON.stringify(isCollapsed));
    }, [isCollapsed]);

    useEffect(() => {
        localStorage.setItem('sidebar-expanded-section', expandedSection ?? '');
    }, [expandedSection]);

    // Auto-expand section when activeView changes
    useEffect(() => {
        if (activeView === 'drilldown') {
            setExpandedSection('drilldown');
        } else if (activeView === 'customer') {
            setExpandedSection('customer');
        }
    }, [activeView]);

    const toggleSection = (sectionId: string) => {
        setExpandedSection(prev => prev === sectionId ? null : sectionId);
    };

    // Accessibility IDs
    const navId = "main-navigation";

    return (
        <div className={cn(
            "h-full items-start shrink-0 z-50 relative hidden lg:flex",
            RESPONSIVE_CONFIG.sidebar.transition
        )}>
            <aside
                className={cn(
                    'h-full flex flex-col border-r border-slate-200 bg-white overflow-visible relative',
                    RESPONSIVE_CONFIG.sidebar.transition,
                    isCollapsed ? "w-24" : "w-[21.2rem]"
                )}
                aria-label="Main Sidebar"
            >
                {/* Header with Integrated Toggle / Expand Icon */}
                <div className="flex items-center justify-center p-3 sm:p-5 h-[94px] sm:h-[115px] relative w-full">
                    {!isCollapsed ? (
                        <>
                            <div className="flex items-center text-left focus:outline-none group/logo relative">
                                <button
                                    onClick={() => onViewChange('portfolio')}
                                    className="flex items-center focus:outline-none"
                                >
                                    <div className="flex items-center justify-center">
                                        <img src="/assets/logo.svg" alt="EG Insights Logo" className="h-[36px] w-auto object-contain" />
                                    </div>
                                </button>
                                {/* Tooltip for logo */}
                                <div className="absolute left-0 -bottom-8 px-2 py-1 bg-slate-700 text-slate-50 text-[10px] font-semibold rounded opacity-0 group-hover/logo:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                                    Overall Portfolio
                                </div>
                            </div>

                            {/* Collapse Toggle */}
                            <div className="relative group/collapse">
                                <button
                                    type="button"
                                    onClick={() => setIsCollapsed(true)}
                                    className="ml-auto p-2.5 text-slate-400 hover:text-brand-900 hover:bg-brand-50/50 rounded-lg transition-colors"
                                >
                                    <PanelLeftClose size={30} />
                                </button>
                                {/* Tooltip for collapse */}
                                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-slate-700 text-slate-50 text-[12px] font-semibold rounded opacity-0 group-hover/collapse:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                                    Collapse
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="relative group">
                            <button
                                type="button"
                                onClick={() => setIsCollapsed(false)}
                                className="p-3.5 text-slate-400 hover:text-brand-900 hover:bg-brand-50 rounded-xl transition-all duration-200 border border-transparent hover:border-brand-100 shadow-sm hover:shadow-md"
                            >
                                <PanelLeftOpen size={32} />
                            </button>
                            {/* Tooltip for Expand */}
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-slate-700 text-slate-50 text-[12px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                                Expand
                            </div>
                        </div>
                    )}
                </div>

                <nav
                    id={navId}
                    className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pt-10 pb-2"
                    role="navigation"
                >

                    <NavItem
                        icon={Compass}
                        label="Drill Down"
                        active={activeView === 'drilldown'}
                        isExpanded={expandedSection === 'drilldown'}
                        onHeaderClick={() => {
                            toggleSection('drilldown');
                            if (activeView !== 'drilldown') onViewChange('drilldown');
                        }}
                        isCollapsed={isCollapsed}
                        hasChildren={true}
                    >
                        {drillDownSelectors}
                    </NavItem>

                    <NavItem
                        icon={Users}
                        label="Customer"
                        active={activeView === 'customer'}
                        isExpanded={expandedSection === 'customer'}
                        onHeaderClick={() => {
                            toggleSection('customer');
                            if (activeView !== 'customer') onViewChange('customer');
                        }}
                        isCollapsed={isCollapsed}
                        hasChildren={true}
                    >
                        {/* Empty placeholder — ready for future child items */}
                        <div className="py-1" />
                    </NavItem>

                    <NavItem
                        icon={BookOpen}
                        label="Metric Definition"
                        active={false}
                        isExpanded={expandedSection === 'metrics'}
                        onHeaderClick={() => {
                            toggleSection('metrics');
                        }}
                        isCollapsed={isCollapsed}
                        hasChildren={true}
                    >
                        <div className="flex flex-col gap-2 py-3">
                            <ChurnDefinitionButton />
                            <RiskDefinitionButton />
                        </div>
                    </NavItem>
                </nav>

            </aside>
        </div>
    );
};

export default Sidebar;
