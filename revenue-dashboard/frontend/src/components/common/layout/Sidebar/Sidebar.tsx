import React, { useEffect } from 'react';
import { Compass, PanelLeftClose, PanelLeftOpen, Users } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { RESPONSIVE_CONFIG } from '@/config/responsive.config';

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
                'w-full flex items-center transition-all duration-200 ease-in-out rounded-lg py-3 text-sm group',
                active
                    ? `${COLORS.activeBg}`
                    : `${COLORS.textInactive} ${COLORS.hoverBg} hover:${COLORS.textPrimary}`,
                isCollapsed ? "justify-center px-0" : "px-3"
            )}
        >
            <div className={cn(
                "flex items-center justify-center shrink-0 transition-colors duration-200",
                isCollapsed ? "w-10 h-10" : "w-5 h-5",
                active ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"
            )}>
                <Icon size={20} strokeWidth={2} />
            </div>

            {/* Label Container - Smooth Collapse */}
            <div className={cn(
                "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                isCollapsed
                    ? "w-0 opacity-0 translate-x-[-10px]"
                    : "w-auto opacity-100 translate-x-0 ml-3 sm:ml-4"
            )}>
                <span className="block font-medium truncate">{label}</span>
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

    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', JSON.stringify(isCollapsed));
    }, [isCollapsed]);

    // Accessibility IDs
    const navId = "main-navigation";

    return (
        <div className={cn(
            "h-full items-start py-4 ml-4 shrink-0 z-50 relative hidden lg:flex",
            RESPONSIVE_CONFIG.sidebar.transition
        )}>
            <aside
                className={cn(
                    'h-full flex flex-col shadow-sm border border-slate-200 bg-white rounded-2xl overflow-visible relative',
                    RESPONSIVE_CONFIG.sidebar.transition,
                    isCollapsed ? "w-20" : "w-64"
                )}
                aria-label="Main Sidebar"
            >
                {/* Header with Integrated Toggle / Expand Icon */}
                <div className="flex items-center justify-center p-3 sm:p-5 h-18 sm:h-[88px] relative w-full">
                    {!isCollapsed ? (
                        <>
                            <button
                                onClick={() => onViewChange('portfolio')}
                                className="flex items-center flex-1 text-left focus:outline-none group/logo"
                                title="Go to Overall Portfolio"
                            >
                                {/* Logo Container */}
                                <div className="w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center bg-white rounded-lg border border-brand-100/50 shrink-0 transition-all duration-300 z-10">
                                    <img src="/assets/logo.png" alt="Logo" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
                                </div>

                                {/* Logo Text */}
                                <div className="overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out flex flex-col justify-center h-10 sm:h-14 ml-3 sm:ml-5">
                                    <span className="text-base font-bold text-slate-900 tracking-tight transition-colors group-hover/logo:text-brand-700">
                                        EG Insights
                                    </span>
                                </div>
                            </button>

                            {/* Collapse Toggle */}
                            <button
                                type="button"
                                onClick={() => setIsCollapsed(true)}
                                className="ml-auto p-2.5 text-slate-400 hover:text-brand-900 hover:bg-brand-50/50 rounded-lg transition-colors"
                                title="Collapse Sidebar"
                            >
                                <PanelLeftClose size={24} />
                            </button>
                        </>
                    ) : (
                        <div className="relative group">
                            <button
                                type="button"
                                onClick={() => setIsCollapsed(false)}
                                className="p-3.5 text-slate-400 hover:text-brand-900 hover:bg-brand-50 rounded-xl transition-all duration-200 border border-transparent hover:border-brand-100 shadow-sm hover:shadow-md"
                                title="Expand Sidebar"
                            >
                                <PanelLeftOpen size={26} />
                            </button>
                            {/* Tooltip for Expand */}
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl translate-x-1 group-hover:translate-x-0">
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
                        label="Investigation"
                        active={activeView === 'drilldown'}
                        onClick={() => onViewChange('drilldown')}
                        isCollapsed={isCollapsed}
                    >
                        {drillDownSelectors}
                    </NavItem>

                    <NavItem
                        icon={Users}
                        label="Customer"
                        active={activeView === 'customer'}
                        onClick={() => onViewChange('customer')}
                        isCollapsed={isCollapsed}
                    />
                </nav>

            </aside>
        </div>
    );
};

export default Sidebar;
