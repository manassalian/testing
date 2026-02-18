import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
                    top: rect.bottom + 4, // Tighter gap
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

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Implementation handled by Backdrop and creation logic
        };
    }, []);

    // Handle click outside using a transparent fixed overlay (easiest for portals)
    // or attaching ref to the portal div.

    // Reset search when opening
    useEffect(() => {
        if (isOpen) setSearchTerm('');
    }, [isOpen]);

    // Use a fixed height for 5 items (approx 32px per item -> ~160px + header)
    const dropdownMaxHeight = options.length > 5 ? 200 : 'auto';

    return (
        <div className={cn('space-y-1.5', disabled && 'opacity-40 grayscale pointer-events-none')} ref={containerRef}>
            {/* Label with tighter spacing */}
            <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wider leading-none ml-1">
                {label}
            </label>

            <div>
                {/* Trigger Button - Enhanced h-10 */}
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        'w-full h-10 bg-white border-2 outline-none rounded-xl px-3 flex items-center justify-between transition-all duration-300',
                        'hover:border-brand-200 hover:shadow-md hover:-translate-y-0.5',
                        isOpen ? 'border-brand-700 shadow-lg ring-4 ring-brand-700/10' : 'border-slate-100'
                    )}
                >
                    <span className={cn('text-[15px] font-extrabold uppercase tracking-tight truncate', value ? 'text-brand-900' : 'text-slate-400')}>
                        {selectedOption ? selectedOption.name : `Select ${label}...`}
                    </span>
                    <ChevronDown
                        size={14}
                        className={cn('text-slate-400 transition-transform duration-300', isOpen && 'rotate-180 text-brand-700')}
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
                                top: coords.top + 2, // Tighter gap (2px)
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
                                        className="w-full bg-transparent border-none focus:ring-0 text-[10px] font-bold text-brand-900 placeholder:text-slate-300 p-0 leading-none h-4"
                                        autoFocus
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>
                            )}

                            {/* Options List - Enhanced */}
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
                                                    value === opt.id ? 'text-brand-700' : 'text-brand-900 group-hover:text-brand-700'
                                                )}>
                                                    {opt.name}
                                                </span>
                                                {opt.description && (
                                                    <span className="text-[9px] font-semibold text-slate-400 truncate w-full mt-0.5">
                                                        {opt.description}
                                                    </span>
                                                )}
                                            </div>
                                            {value === opt.id && (
                                                <Check size={12} className="text-brand-700 flex-shrink-0 ml-1" />
                                            )}
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-2 py-4 text-center">
                                        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">No Results</p>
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

export default Selector;
