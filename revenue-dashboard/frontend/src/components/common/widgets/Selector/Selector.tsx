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
            // Check if click is inside the button or the portal content (we need a ref for portal content too if strict, but checking if it's NOT the button is a good start if we assume styling handles the rest. Actually, simpler: if click is NOT in containerRef, close it. But portal is outside containerRef.)
            // We need to check if target is distinct from button.

            // Best approach for Portal: 
            // 1. If click is inside buttonRef, do nothing (toggle handles it or it's ignored) -> Actually toggle handles it.
            // 2. If click is inside dropdown (we need a ref for it), do nothing.
            // 3. Else, setOpen(false).

            // However, since the dropdown is in a portal, we can't easily ref it from inside the component without more state/refs.
            // Alternative: stopPropagation on dropdown click.
        };

        // document.addEventListener('mousedown', handleClickOutside);
        // return () => document.removeEventListener('mousedown', handleClickOutside);
        // Implemented simpler close logic below with backdrop or specific event handling
    }, []);

    // Handle click outside using a transparent fixed overlay (easiest for portals)
    // or attaching ref to the portal div.

    // Reset search when opening
    useEffect(() => {
        if (isOpen) setSearchTerm('');
    }, [isOpen]);

    // Use a fixed height for 5 items (approx 28px per item -> ~140px + header)
    const dropdownMaxHeight = options.length > 5 ? 180 : 'auto';

    return (
        <div className={cn('space-y-0.5', disabled && 'opacity-40 grayscale pointer-events-none')} ref={containerRef}>
            {/* Label with tighter spacing */}
            <label className="text-[8.5px] font-bold text-slate-400 uppercase tracking-wider leading-none ml-1">
                {label}
            </label>

            <div>
                {/* Trigger Button - Compact h-8 */}
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        'w-full h-8 bg-white border outline-none rounded-md px-2.5 flex items-center justify-between transition-all duration-200',
                        'hover:border-indigo-300 hover:shadow-sm',
                        isOpen ? 'border-indigo-500 shadow-sm ring-1 ring-indigo-500/20' : 'border-slate-200'
                    )}
                >
                    <span className={cn('text-[8.5px] font-bold uppercase tracking-tight truncate', value ? 'text-slate-800' : 'text-slate-400')}>
                        {selectedOption ? selectedOption.name : `Select ${label}...`}
                    </span>
                    <ChevronDown
                        size={12}
                        className={cn('text-slate-400 transition-transform duration-200', isOpen && 'rotate-180 text-indigo-500')}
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
                            className="fixed bg-white border border-slate-200 rounded-md shadow-lg z-[9999] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-100 origin-top"
                            style={{
                                top: coords.top + 2, // Even tighter gap (2px)
                                left: coords.left,
                                width: coords.width,
                                maxHeight: dropdownMaxHeight
                            }}
                        >
                            {/* Search Input */}
                            {options.length > 5 && (
                                <div className="p-1.5 border-b border-slate-100 flex items-center gap-2 bg-slate-50/80 shrink-0">
                                    <Search size={10} className="text-slate-400 ml-1" />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-transparent border-none focus:ring-0 text-[8.5px] font-bold text-slate-700 placeholder:text-slate-300 p-0 leading-none h-3"
                                        autoFocus
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>
                            )}

                            {/* Options List - Compact */}
                            <div className="overflow-y-auto custom-scrollbar p-1">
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
                                                'w-full px-2 py-1.5 flex items-center justify-between group transition-colors rounded text-left mb-0.5',
                                                'hover:bg-indigo-50',
                                                value === opt.id ? 'bg-indigo-50' : 'bg-transparent'
                                            )}
                                        >
                                            <div className="flex flex-col items-start overflow-hidden">
                                                <span className={cn(
                                                    'text-[8.5px] font-bold uppercase tracking-tight truncate w-full',
                                                    value === opt.id ? 'text-indigo-700' : 'text-slate-600 group-hover:text-indigo-600'
                                                )}>
                                                    {opt.name}
                                                </span>
                                                {opt.description && (
                                                    <span className="text-[8px] font-medium text-slate-400 truncate w-full">
                                                        {opt.description}
                                                    </span>
                                                )}
                                            </div>
                                            {value === opt.id && (
                                                <Check size={10} className="text-indigo-600 flex-shrink-0 ml-1" />
                                            )}
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-2 py-3 text-center">
                                        <p className="text-[9px] font-bold text-slate-300 uppercase">No Results</p>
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
