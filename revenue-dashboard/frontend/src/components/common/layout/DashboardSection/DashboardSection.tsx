import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface DashboardSectionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
    description?: string;
    headerAction?: React.ReactNode;
}

const DashboardSection: React.FC<DashboardSectionProps> = ({
    title,
    children,
    defaultOpen = true,
    description,
    headerAction
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="w-full flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500 mb-8">
            <div className="flex items-center justify-between group">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-3 text-slate-800 hover:text-indigo-600 transition-colors group focus:outline-none"
                    aria-expanded={isOpen}
                >
                    <div className={`
                        p-1.5 rounded-lg bg-white border border-slate-200 shadow-sm
                        group-hover:border-indigo-200 group-hover:shadow-indigo-100/50
                        transition-all duration-300
                    `}>
                        <ChevronRight
                            size={16}
                            className={`
                                transition-transform duration-300 ease-in-out text-slate-400 group-hover:text-indigo-500
                                ${isOpen ? 'rotate-90' : 'rotate-0'}
                            `}
                        />
                    </div>

                    <div className="flex flex-col items-start text-left">
                        <h2 className="text-lg font-black tracking-tight uppercase flex items-center gap-3">
                            {title}
                            {!isOpen && (
                                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                    Hidden
                                </span>
                            )}
                        </h2>
                        {description && isOpen && (
                            <p className="text-xs font-medium text-slate-400 animate-in fade-in slide-in-from-left-2 duration-300">
                                {description}
                            </p>
                        )}
                    </div>
                </button>

                {/* Optional Header Actions (e.g. Export, Filter) */}
                {headerAction && isOpen && (
                    <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                        {headerAction}
                    </div>
                )}
            </div>

            <div
                className={`
                    grid transition-all duration-500 ease-in-out
                    ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                `}
            >
                <div className="overflow-hidden">
                    <div className="pt-2 pb-1">
                        {children}
                    </div>
                </div>
            </div>

            {/* Divider when open */}
            {isOpen && (
                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50 mt-4" />
            )}
        </div>
    );
};

export default DashboardSection;
