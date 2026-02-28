import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Search } from 'lucide-react';
import { cn } from '@/utils/classnames';

interface FilterSelectOption {
    value: string;
    label: string;
}

interface FilterSelectProps {
    value: string;
    options: FilterSelectOption[];
    onChange: (value: string) => void;
    placeholder?: string;
    searchable?: boolean;
    className?: string;
}

const FilterSelect: React.FC<FilterSelectProps> = ({
    value,
    options,
    onChange,
    placeholder = 'Select option...',
    searchable = false,
    className
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [dropdownCoords, setDropdownCoords] = useState({ top: 0, left: 0, width: 0 });
    const buttonRef = useRef<HTMLButtonElement>(null);

    // Update dropdown position when opening
    useEffect(() => {
        if (isOpen && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            setDropdownCoords({
                top: rect.bottom + 4,
                left: rect.left,
                width: rect.width
            });
        }
        if (!isOpen) setSearchTerm('');
    }, [isOpen]);

    const selectedOption = options.find(opt => opt.value === value);

    const filteredOptions = searchable && searchTerm
        ? options.filter(opt => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
        : options;

    return (
        <div className={cn("relative w-[236px]", className)}>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'w-full appearance-none bg-white border-2 border-slate-100 rounded-xl px-4 h-12 pr-10 text-sm font-semibold text-slate-900 uppercase tracking-tight transition-all duration-300 flex items-center justify-between',
                    'hover:border-brand-200 hover:shadow-md hover:-translate-y-0.5',
                    isOpen ? 'border-brand-700 shadow-lg ring-4 ring-brand-700/10' : ''
                )}
            >
                <span className={cn('whitespace-nowrap overflow-hidden text-ellipsis', selectedOption ? 'text-brand-800' : 'text-slate-400')}>
                    {selectedOption?.label || placeholder}
                </span>
                <ChevronDown
                    size={18}
                    className={cn(
                        'text-slate-400 transition-transform duration-300 shrink-0 ml-2',
                        isOpen && 'rotate-180 text-brand-700'
                    )}
                />
            </button>

            {/* Portal Dropdown Menu */}
            {isOpen && createPortal(
                <>
                    <div
                        className="fixed inset-0 z-[9998] cursor-default bg-transparent"
                        onClick={() => setIsOpen(false)}
                    />
                    <div
                        className="fixed bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl shadow-2xl z-[9999] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 origin-top"
                        style={{
                            top: dropdownCoords.top,
                            left: dropdownCoords.left,
                            width: dropdownCoords.width,
                            maxHeight: '300px'
                        }}
                    >
                        {/* Search Input */}
                        {searchable && (
                            <div className="p-2 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50 shrink-0">
                                <Search size={13} className="text-slate-400 ml-1 shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-transparent border-none focus:ring-0 text-xs font-medium text-slate-700 placeholder:text-slate-400 p-0 leading-none h-5 outline-none"
                                    autoFocus
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>
                        )}

                        {/* Options List */}
                        <div className="overflow-y-auto custom-scrollbar p-2">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((opt) => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => {
                                            onChange(opt.value);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            'w-full px-3 py-2 flex items-center justify-between group transition-all rounded-lg text-left mb-1 text-[10px] font-semibold uppercase tracking-tight',
                                            'hover:bg-brand-50/80',
                                            value === opt.value ? 'bg-brand-50 text-brand-700' : 'bg-transparent text-slate-600 group-hover:text-brand-800'
                                        )}
                                    >
                                        <span>{opt.label}</span>
                                        {value === opt.value && (
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-700 flex-shrink-0 ml-2" />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="px-3 py-4 text-center">
                                    <p className="text-xs font-medium text-slate-400">No results</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>,
                document.body
            )}
        </div>
    );
};

export default FilterSelect;
