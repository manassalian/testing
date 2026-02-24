import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check, Search } from 'lucide-react';
import { cn } from '@/utils/classnames';

interface SelectionSelectorProps {
    label: string;
    value: string | null;
    options: any[];
    onChange: (val: string) => void;
    disabled?: boolean;
}

const SelectionSelector: React.FC<SelectionSelectorProps> = ({ label, value, options, onChange, disabled }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });

    const selectedOption = options.find(opt => opt.id === value);

    // Filter options based on search
    const filteredOptions = options.filter(opt =>
        opt.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Update position when opening
    useEffect(() => {
        if (isOpen && buttonRef.current) {
            const updatePosition = () => {
                const rect = buttonRef.current!.getBoundingClientRect();
                setCoords({
                    top: rect.bottom + 4,
                    left: rect.left,
                    width: rect.width
                });
            };

            updatePosition();
            window.addEventListener('resize', updatePosition);
            window.addEventListener('scroll', updatePosition, true);

            return () => {
                window.removeEventListener('resize', updatePosition);
                window.removeEventListener('scroll', updatePosition, true);
            };
        }
    }, [isOpen]);

    // Reset search when opening
    useEffect(() => {
        if (isOpen) setSearchTerm('');
    }, [isOpen]);

    const dropdownMaxHeight = options.length > 5 ? 200 : 'auto';

    return (
        <div className={cn('relative', disabled && 'opacity-40 grayscale pointer-events-none')} ref={containerRef}>
            <div>
                {/* Horizontal Trigger Button */}
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        'w-full h-10 bg-white border-2 outline-none rounded-xl px-3 flex items-center justify-between transition-all duration-300 gap-3',
                        'hover:border-brand-200 hover:shadow-md',
                        isOpen ? 'border-brand-700 shadow-lg ring-4 ring-brand-700/10' : 'border-slate-100'
                    )}
                >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-tight whitespace-nowrap shrink-0">
                            {label}
                        </span>
                        <div className="w-px h-4 bg-slate-200 shrink-0" />
                        <span className={cn('text-[12px] font-extrabold uppercase tracking-tight truncate flex-1 text-left', value ? 'text-brand-800' : 'text-slate-400')}>
                            {selectedOption ? selectedOption.name : `ALL`}
                        </span>
                    </div>
                    <ChevronDown
                        size={14}
                        className={cn('text-slate-400 transition-transform duration-300 shrink-0', isOpen && 'rotate-180 text-brand-700')}
                    />
                </button>

                {/* Portal Dropdown */}
                {isOpen && createPortal(
                    <>
                        <div
                            className="fixed inset-0 z-[9998] cursor-default bg-transparent"
                            onClick={() => setIsOpen(false)}
                        />

                        <div
                            className="fixed bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl shadow-2xl z-[9999] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 origin-top"
                            style={{
                                top: coords.top + 2,
                                left: coords.left,
                                width: coords.width,
                                maxHeight: dropdownMaxHeight
                            }}
                        >
                            {/* Search Input */}
                            {options.length > 5 && (
                                <div className="p-2 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50 shrink-0">
                                    <Search size={12} className="text-slate-400 ml-1" />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-transparent border-none focus:ring-0 text-[12px] font-medium text-slate-700 placeholder:text-slate-400 p-0 leading-none h-4 underline-none outline-none shadow-none"
                                        autoFocus
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>
                            )}

                            {/* Options List */}
                            <div className="overflow-y-auto custom-scrollbar p-1.5">
                                {filteredOptions.length > 0 ? (
                                    filteredOptions.map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onChange(opt.id);
                                                setIsOpen(false);
                                            }}
                                            className={cn(
                                                'w-full px-2.5 py-2 flex items-center justify-between group transition-all rounded-lg text-left mb-1',
                                                'hover:bg-brand-50/80',
                                                value === opt.id ? 'bg-brand-50' : 'bg-transparent'
                                            )}
                                        >
                                            <div className="flex flex-col items-start overflow-hidden">
                                                <span className={cn(
                                                    'text-[10px] font-extrabold uppercase tracking-tight truncate w-full',
                                                    value === opt.id ? 'text-brand-700' : 'text-slate-600 group-hover:text-brand-800'
                                                )}>
                                                    {opt.name}
                                                </span>
                                            </div>
                                            {value === opt.id && (
                                                <Check size={12} className="text-brand-700 flex-shrink-0 ml-1" />
                                            )}
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-2 py-4 text-center">
                                        <p className="text-[12px] font-medium text-slate-400">No Results</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>,
                    document.body
                )}
            </div>
        </div>
    );
};

export default SelectionSelector;
