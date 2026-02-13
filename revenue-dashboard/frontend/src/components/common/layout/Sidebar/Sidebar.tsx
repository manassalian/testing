import React, { useEffect, useMemo } from 'react';
import { GitBranch, ChevronLeft, ChevronRight, LayoutDashboard } from 'lucide-react';
import { cn } from '@/utils/classnames';

/**
 * --- Constants ---
 * Using semi-transparent RGBA for glassmorphism
 */
const COLORS = {
    sidebarBg: "rgba(242, 245, 255, 0.95)", // Ultra-light pastel blue (near-white)
    activeBg: "rgba(248, 250, 252, 1)", // slate-50
    headerBg: "rgba(255, 255, 255, 0.35)",
    hoverBg: "rgba(255, 255, 255, 0.65)",
    textActive: "text-indigo-600",
    textInactive: "text-slate-500",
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
    <div className="relative group/item mb-1 px-4 transition-all duration-300">
        <div className={cn(
            "transition-all duration-500 rounded-[2.5rem]",
            active && !isCollapsed && children ? "bg-slate-50 shadow-xl shadow-indigo-900/5 border border-white/60" : ""
        )}>
            <button
                type="button"
                onClick={onClick}
                aria-current={active ? 'page' : undefined}
                className={cn(
                    'w-full flex items-center transition-all duration-500 relative z-10 group/btn rounded-[2.5rem]',
                    isCollapsed ? 'justify-center py-5' : 'px-8 py-5',
                    active && (!children || isCollapsed)
                        ? `bg-slate-50 shadow-lg shadow-indigo-200/20 ${COLORS.textActive}`
                        : active && children && !isCollapsed
                            ? `${COLORS.textActive} pb-2`
                            : `${COLORS.textInactive} hover:text-indigo-500 focus:outline-none`
                )}
            >
                {/* Hover Indicator Box (Only for Inactive) */}
                {!active && (
                    <div className="absolute inset-0 bg-transparent group-hover/item:bg-white/40 backdrop-blur-sm border border-transparent group-hover/item:border-white/60 rounded-[2rem] transition-all duration-300 -z-10" />
                )}

                <div className={cn(
                    "flex items-center justify-center transition-all duration-500 shrink-0",
                    isCollapsed ? "w-8 h-8" : "w-6 h-6",
                    !active && "group-hover/btn:scale-110 group-hover/btn:rotate-3"
                )}>
                    <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                </div>

                {!isCollapsed && (
                    <span className={cn(
                        "ml-4 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300",
                        active ? "opacity-100" : "opacity-60 group-hover/item:opacity-100"
                    )}>
                        {label}
                    </span>
                )}
            </button>

            {/* Unified Selector Container */}
            {active && !isCollapsed && children && (
                <div className="px-8 pb-10 pt-2 animate-in fade-in slide-in-from-top-2 duration-500 ease-out">
                    <div className="h-px bg-slate-200/60 w-full mb-8" />
                    <div className="space-y-6">
                        {children}
                    </div>
                </div>
            )}
        </div>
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
        <div className="h-full flex items-center py-6 ml-6 shrink-0 z-50">
            <aside
                className={cn(
                    'h-full flex flex-col transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] backdrop-blur-2xl shadow-[0_32px_64px_-16px_rgba(45,35,66,0.08)]',
                    isCollapsed ? 'w-24 rounded-[3rem]' : 'w-[300px] rounded-[4rem]'
                )}
                style={{ backgroundColor: COLORS.sidebarBg }}
                aria-label="Main Sidebar"
            >
                {/* Header Squircle Area */}
                <div className="p-4 pt-6">
                    <div className={cn(
                        "transition-all duration-500 backdrop-blur-md border border-white/50 flex flex-col items-center justify-center",
                        isCollapsed ? "p-2 rounded-[2.25rem]" : "p-6 rounded-[2.75rem]"
                    )}
                        style={{ backgroundColor: COLORS.headerBg }}>
                        <button
                            type="button"
                            onClick={() => onViewChange('portfolio')}
                            className={cn(
                                "flex items-center transition-all duration-500 hover:scale-105 group w-full outline-none",
                                isCollapsed ? "justify-center" : "gap-5"
                            )}
                            aria-label="Go to Portfolio"
                        >
                            <div className={cn(
                                "bg-white rounded-[1rem] flex items-center justify-center shadow-md shadow-indigo-100/30 border border-white/60 shrink-0 transition-all duration-500 group-hover:rotate-6",
                                isCollapsed ? "w-11 h-11 p-2" : "w-12 h-12 p-2.5"
                            )}>
                                <img src="/assets/logo.png" alt="Analytics Insights Logo" className="w-full h-full object-contain" />
                            </div>
                            {!isCollapsed && (
                                <div className="flex flex-col text-left">
                                    <span className="text-lg font-black uppercase tracking-tighter text-slate-800">Insights</span>
                                </div>
                            )}
                        </button>
                    </div>
                </div>

                {/* Navigation Section */}
                <nav
                    id={navId}
                    className="flex-1 overflow-y-auto no-scrollbar py-6"
                    role="navigation"
                >
                    <NavItem
                        icon={LayoutDashboard}
                        label="Portfolio"
                        active={activeView === 'portfolio'}
                        onClick={() => onViewChange('portfolio')}
                        isCollapsed={isCollapsed}
                    />

                    <NavItem
                        icon={GitBranch}
                        label="Investigation"
                        active={activeView === 'drilldown'}
                        onClick={() => onViewChange('drilldown')}
                        isCollapsed={isCollapsed}
                    >
                        {drillDownSelectors}
                    </NavItem>
                </nav>

                {/* Footer Toggle Controller */}
                <div className="p-6">
                    <button
                        type="button"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        aria-expanded={!isCollapsed}
                        aria-controls={navId}
                        className="w-full flex items-center justify-center gap-3 py-5 rounded-[2.25rem] border border-white/40 bg-white/20 hover:bg-white/60 transition-all duration-500 text-slate-600 hover:text-indigo-700 group focus:outline-none"
                    >
                        <div className="transition-transform duration-500 group-hover:scale-110">
                            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={18} />}
                        </div>
                        {!isCollapsed && (
                            <span className="text-[9px] font-black uppercase tracking-[0.25em] opacity-50 group-hover:opacity-100 transition-opacity">
                                Minimize
                            </span>
                        )}
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default Sidebar;
