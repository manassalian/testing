import React, { useEffect } from 'react';
import { Globe, Compass, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

/**
 * --- Constants ---
 * Using semi-transparent RGBA for glassmorphism
 */
const COLORS = {
    sidebarBg: "bg-[#F9FAFB]", // Off-white
    activeBg: "bg-brand-100/40",
    hoverBg: "hover:bg-slate-100/50",
    textActive: "text-brand-700",
    textInactive: "text-slate-500",
    textPrimary: "text-brand-900",
    border: "border-slate-200/60",
} as const;

interface NavItemProps {
    icon: React.ElementType;
    label: string;
    active: boolean;
    onClick: () => void;
    isCollapsed: boolean;
    children?: React.ReactNode;
}

/**
 * NavItem Component
 * Improved with accessibility and simplified straight active state.
 */
const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, onClick, isCollapsed, children }) => (
    <div className="px-2 sm:px-3 mb-1.5 sm:mb-2 relative group">
        <button
            type="button"
            onClick={onClick}
            aria-current={active ? 'page' : undefined}
            className={cn(
                'w-full flex items-center transition-all duration-300 ease-in-out rounded-xl py-2.5 sm:py-4 font-black text-base sm:text-lg overflow-hidden',
                active
                    ? `${COLORS.activeBg} ${COLORS.textActive}`
                    : `${COLORS.textInactive} ${COLORS.hoverBg} hover:${COLORS.textPrimary}`,
                isCollapsed ? "justify-center px-0" : "px-3 sm:px-5"
            )}
        >
            <div className={cn(
                "flex items-center justify-center shrink-0 transition-all duration-300",
                isCollapsed ? "w-14" : "w-7"
            )}>
                <Icon size={isCollapsed ? 29 : 27} strokeWidth={active ? 2.5 : 2} />
            </div>

            {/* Label Container - Smooth Collapse */}
            <div className={cn(
                "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                isCollapsed
                    ? "w-0 opacity-0 translate-x-[-10px]"
                    : "w-auto opacity-100 translate-x-0 ml-3 sm:ml-4"
            )}>
                <span className="block">{label}</span>
            </div>
        </button>

        {/* Tooltip for Collapsed State */}
        {isCollapsed && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-slate-800 text-white text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                {label}
            </div>
        )}

        {/* Children (Selectors) - Only show when expanded */}
        {active && !isCollapsed && children && (
            <div className={cn(
                "mt-0.5 ml-1 pl-3 border-l-2 border-slate-100/60 overflow-hidden transition-all duration-500",
                "animate-in fade-in slide-in-from-top-1"
            )}>
                <div className="py-1">
                    {children}
                </div>
            </div>
        )}
    </div>
);

interface SidebarProps {
    activeView: 'portfolio' | 'drilldown';
    onViewChange: (view: 'portfolio' | 'drilldown') => void;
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

    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', JSON.stringify(isCollapsed));
    }, [isCollapsed]);

    // Accessibility IDs
    const navId = "main-navigation";

    return (
        <div className={cn(
            "h-full items-center py-6 ml-4 shrink-0 z-50 relative hidden lg:flex",
            RESPONSIVE_CONFIG.sidebar.transition
        )}>
            <aside
                className={cn(
                    'h-full flex flex-col shadow-sm border border-slate-200/60 border-r-brand-50/40 shadow-[1px_0_15px_rgba(227,242,253,0.4)] overflow-visible relative',
                    RESPONSIVE_CONFIG.sidebar.transition,
                    COLORS.sidebarBg,
                    isCollapsed
                        ? `${RESPONSIVE_CONFIG.sidebar.width.collapsed} ${RESPONSIVE_CONFIG.sidebar.borderRadius.collapsed}`
                        : `${RESPONSIVE_CONFIG.sidebar.width.expanded} ${RESPONSIVE_CONFIG.sidebar.borderRadius.expanded}`
                )}
                aria-label="Main Sidebar"
            >
                {/* Header with Integrated Toggle */}
                <div className="flex items-center p-3 sm:p-5 mb-2 sm:mb-3 h-18 sm:h-[88px] relative">
                    {/* Logo Container */}
                    <div className={cn(
                        "w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center bg-white rounded-lg border border-brand-100/50 shrink-0 transition-all duration-300 z-10",
                        isCollapsed ? "mx-auto" : ""
                    )}>
                        <img src="/assets/logo.png" alt="Logo" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />

                        {/* Tooltip for Logo when collapsed */}
                        {isCollapsed && (
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 bg-brand-900 text-white text-xs font-medium rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md group-hover:opacity-100">
                                INSIGHTS
                            </div>
                        )}
                    </div>

                    {/* Logo Text - Animate Width/Opacity */}
                    <div className={cn(
                        "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out flex flex-col justify-center h-10 sm:h-14",
                        isCollapsed
                            ? "w-0 opacity-0 ml-0"
                            : "w-auto opacity-100 ml-3 sm:ml-5"
                    )}>
                        <span className="text-lg sm:text-xl font-black text-brand-900 tracking-tight uppercase">
                            INSIGHTS
                        </span>
                    </div>

                    {/* Toggle Button (When Expanded) - Pushed to right */}
                    {!isCollapsed && (
                        <button
                            type="button"
                            onClick={() => setIsCollapsed(true)}
                            className="ml-auto p-2.5 text-slate-400 hover:text-brand-900 hover:bg-brand-50/50 rounded-lg transition-colors"
                            title="Collapse Sidebar"
                        >
                            <PanelLeftClose size={24} />
                        </button>
                    )}
                </div>

                {/* Navigation Section */}
                <nav
                    id={navId}
                    className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar py-2"
                    role="navigation"
                >
                    <NavItem
                        icon={Globe}
                        label="Overall Portfolio"
                        active={activeView === 'portfolio'}
                        onClick={() => onViewChange('portfolio')}
                        isCollapsed={isCollapsed}
                    />

                    <NavItem
                        icon={Compass}
                        label="Investigation"
                        active={activeView === 'drilldown'}
                        onClick={() => onViewChange('drilldown')}
                        isCollapsed={isCollapsed}
                    >
                        {drillDownSelectors}
                    </NavItem>
                </nav>

                {/* Divider Line */}
                <div className="mx-4 border-t border-slate-100 my-2" />

                {/* Footer / Toggle (When Collapsed) */}
                {isCollapsed && (
                    <div className="p-4 flex justify-center group relative">
                        <button
                            type="button"
                            onClick={() => setIsCollapsed(false)}
                            className="p-3.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Expand Sidebar"
                        >
                            <PanelLeftOpen size={29} />
                        </button>
                        {/* Tooltip for Expand */}
                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-slate-800 text-white text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                            Expand
                        </div>
                    </div>
                )}

            </aside>
        </div>
    );
};

export default Sidebar;
