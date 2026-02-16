import React, { useEffect } from 'react';
import { Globe, Compass, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '@/utils/classnames';

/**
 * --- Constants ---
 * Using semi-transparent RGBA for glassmorphism
 */
const COLORS = {
    sidebarBg: "bg-[#F9FAFB]", // Off-white
    activeBg: "bg-indigo-50/50",
    hoverBg: "hover:bg-slate-100/50",
    textActive: "text-indigo-600",
    textInactive: "text-slate-500",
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
    <div className="px-3 mb-1.5 relative group">
        <button
            type="button"
            onClick={onClick}
            aria-current={active ? 'page' : undefined}
            className={cn(
                'w-full flex items-center transition-all duration-300 ease-in-out rounded-xl py-3 font-medium text-sm overflow-hidden',
                active
                    ? `${COLORS.activeBg} ${COLORS.textActive}`
                    : `${COLORS.textInactive} ${COLORS.hoverBg} hover:text-slate-800`,
                isCollapsed ? "justify-center px-0" : "px-4"
            )}
        >
            <div className={cn(
                "flex items-center justify-center shrink-0 transition-all duration-300",
                isCollapsed ? "w-10" : "w-5" // Adjusting width to constrain icon movement
            )}>
                <Icon size={20} strokeWidth={active ? 2.5 : 2} />
            </div>

            {/* Label Container - Smooth Collapse */}
            <div className={cn(
                "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out",
                isCollapsed
                    ? "w-0 opacity-0 translate-x-[-10px]"
                    : "w-auto opacity-100 translate-x-0 ml-3"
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
                "mt-2 ml-4 pl-4 border-l-2 border-slate-100 overflow-hidden transition-all duration-500",
                "animate-in fade-in slide-in-from-top-2"
            )}>
                <div className="py-2">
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
        <div className="h-full flex items-center py-6 ml-4 shrink-0 z-50 relative">
            <aside
                className={cn(
                    'h-full flex flex-col shadow-sm border border-slate-200/60 overflow-visible transition-[width] duration-300 ease-in-out relative',
                    COLORS.sidebarBg,
                    isCollapsed ? 'w-[80px] rounded-2xl' : 'w-[240px] rounded-3xl'
                )}
                aria-label="Main Sidebar"
            >
                {/* Header with Integrated Toggle */}
                <div className="flex items-center p-4 mb-2 h-16 relative">
                    {/* Logo Container */}
                    <div className={cn(
                        "w-10 h-10 flex items-center justify-center bg-white rounded-lg border border-slate-200 shrink-0 transition-all duration-300 z-10",
                        isCollapsed ? "mx-auto" : ""
                    )}>
                        <img src="/assets/logo.png" alt="Logo" className="w-6 h-6 object-contain" />

                        {/* Tooltip for Logo when collapsed */}
                        {isCollapsed && (
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 bg-slate-800 text-white text-xs font-medium rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md group-hover:opacity-100">
                                INSIGHTS
                            </div>
                        )}
                    </div>

                    {/* Logo Text - Animate Width/Opacity */}
                    <div className={cn(
                        "overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out flex flex-col justify-center h-10",
                        isCollapsed
                            ? "w-0 opacity-0 ml-0"
                            : "w-auto opacity-100 ml-3"
                    )}>
                        <span className="text-base font-bold text-slate-900 tracking-tight uppercase">
                            INSIGHTS
                        </span>
                    </div>

                    {/* Toggle Button (When Expanded) - Pushed to right */}
                    {!isCollapsed && (
                        <button
                            type="button"
                            onClick={() => setIsCollapsed(true)}
                            className="ml-auto p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Collapse Sidebar"
                        >
                            <PanelLeftClose size={18} />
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
                            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Expand Sidebar"
                        >
                            <PanelLeftOpen size={20} />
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
