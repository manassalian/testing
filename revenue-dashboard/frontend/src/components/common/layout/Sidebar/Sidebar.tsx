import React, { useEffect } from 'react';
import { BarChart3, GitBranch, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/classnames';

interface NavItemProps {
    icon: React.ElementType;
    label: string;
    active: boolean;
    onClick: () => void;
    isCollapsed: boolean;
    children?: React.ReactNode;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, onClick, isCollapsed, children }) => (
    <div>
        <button
            onClick={onClick}
            className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                active
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
        >
            <Icon size={20} />
            {!isCollapsed && <span className="text-sm font-semibold">{label}</span>}
        </button>
        {active && !isCollapsed && children && (
            <div className="mt-2 animate-in slide-in-from-top-2 duration-300">
                {children}
            </div>
        )}
    </div>
);

interface SidebarProps {
    activeView: 'portfolio' | 'drilldown';
    onViewChange: (view: 'portfolio' | 'drilldown') => void;
    drillDownSelectors?: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, drillDownSelectors }) => {
    const [isCollapsed, setIsCollapsed] = React.useState(() => {
        const saved = localStorage.getItem('sidebar-collapsed');
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', JSON.stringify(isCollapsed));
    }, [isCollapsed]);

    return (
        <aside className={cn(
            'h-full bg-indigo-50/20 border-r border-slate-200 flex flex-col shrink-0 z-50 transition-all duration-300',
            isCollapsed ? 'w-20' : 'w-[280px]'
        )}>
            {/* Logo */}
            <div className="p-5 border-b border-slate-100 flex items-center gap-3 bg-white/40 backdrop-blur-sm">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-slate-200 p-2 shrink-0">
                    <img src="/assets/logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>
                {!isCollapsed && (
                    <div className="flex flex-col">
                        <span className="text-xl font-black uppercase tracking-tighter leading-none text-slate-800">Insights</span>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
                <NavItem
                    icon={BarChart3}
                    label="Overall Portfolio"
                    active={activeView === 'portfolio'}
                    onClick={() => onViewChange('portfolio')}
                    isCollapsed={isCollapsed}
                />

                <NavItem
                    icon={GitBranch}
                    label="Drill Down"
                    active={activeView === 'drilldown'}
                    onClick={() => onViewChange('drilldown')}
                    isCollapsed={isCollapsed}
                >
                    {drillDownSelectors}
                </NavItem>
            </div>

            {/* Collapse Toggle */}
            <div className="p-4 border-t border-slate-200">
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-all text-slate-600 hover:text-slate-900"
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    {!isCollapsed && <span className="text-xs font-semibold">Collapse</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
