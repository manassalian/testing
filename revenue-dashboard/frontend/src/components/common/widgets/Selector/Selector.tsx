import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';
import { cn } from '@/utils/classnames';

interface SelectorProps {
    label: string;
    value: string | null;
    options: any[];
    onChange: (val: string) => void;
    disabled?: boolean;
}

const Selector: React.FC<SelectorProps> = ({ label, value, options, onChange, disabled }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.id === value);

    // Filter options based on search
    const filteredOptions = options.filter(opt =>
        opt.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Reset search when opening
    useEffect(() => {
        if (isOpen) setSearchTerm('');
    }, [isOpen]);

    return (
        <div className={cn('space-y-1.5', disabled && 'opacity-40 grayscale pointer-events-none')} ref={containerRef}>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none ml-1">
                {label}
            </label>

            <div className="relative">
                {/* Trigger Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        'w-full h-11 bg-white border rounded-xl px-4 flex items-center justify-between transition-all duration-200 hover:border-slate-300 hover:shadow-sm',
                        isOpen ? 'border-indigo-400 ring-4 ring-indigo-50' : 'border-slate-200'
                    )}
                >
                    <span className={cn('text-[11px] font-black uppercase tracking-wider truncate', value ? 'text-slate-900' : 'text-slate-400')}>
                        {selectedOption ? selectedOption.name : `Select ${label}...`}
                    </span>
                    <ChevronDown
                        size={16}
                        className={cn('text-slate-400 transition-transform duration-300', isOpen && 'rotate-180 text-indigo-500')}
                    />
                </button>

                {/* Dropdown Content */}
                {isOpen && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 origin-top">

                        {/* Search Input (only if many options) */}
                        {options.length > 5 && (
                            <div className="p-2 border-b border-slate-50 flex items-center gap-2 bg-slate-50/50">
                                <Search size={14} className="text-slate-400 ml-2" />
                                <input
                                    type="text"
                                    placeholder="Quick Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-transparent border-none focus:ring-0 text-[11px] font-bold text-slate-700 placeholder:text-slate-300 py-1.5"
                                    autoFocus
                                />
                            </div>
                        )}

                        {/* Options List */}
                        <div className="max-h-60 overflow-y-auto custom-scrollbar py-2">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => {
                                            onChange(opt.id);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            'w-full px-4 py-2.5 flex items-center justify-between group transition-colors hover:bg-indigo-50/50 relative',
                                            value === opt.id && 'bg-indigo-50/80'
                                        )}
                                    >
                                        <div className="flex flex-col items-start">
                                            <span className={cn(
                                                'text-[11px] font-black uppercase tracking-tight',
                                                value === opt.id ? 'text-indigo-700' : 'text-slate-700 group-hover:text-indigo-600'
                                            )}>
                                                {opt.name}
                                            </span>
                                            {opt.description && (
                                                <span className="text-[9px] font-bold text-slate-400 truncate max-w-[180px]">
                                                    {opt.description}
                                                </span>
                                            )}
                                        </div>
                                        {value === opt.id && (
                                            <Check size={14} className="text-indigo-600" />
                                        )}

                                        {/* Active bar */}
                                        {value === opt.id && (
                                            <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-indigo-500 rounded-r-full" />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="px-4 py-8 text-center">
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No Results Found</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Selector;
