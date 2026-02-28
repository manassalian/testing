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
    disableTooltip?: boolean;
}

const Selector: React.FC<SelectorProps> = ({ label, value, options, onChange, disabled, disableTooltip }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showTooltip, setShowTooltip] = useState<string | null>(null);
    const [tooltipCoords, setTooltipCoords] = useState({ top: 0, left: 0 });
    const [hoverTarget, setHoverTarget] = useState<string | null>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const optionRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
    const [dropdownCoords, setDropdownCoords] = useState({ top: 0, left: 0, width: 0 });
    const hideTooltipTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const selectedOption = options.find(opt => opt.id === value);

    const filteredOptions = options.filter(opt =>
        opt.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Update dropdown position when opening
    useEffect(() => {
        if (isOpen && buttonRef.current) {
            const updatePosition = () => {
                const rect = buttonRef.current!.getBoundingClientRect();
                setDropdownCoords({ top: rect.bottom + 4, left: rect.left, width: rect.width });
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

    useEffect(() => {
        if (isOpen) setSearchTerm('');
    }, [isOpen]);

    // Show/hide tooltip based on hover target
    useEffect(() => {
        clearTimeout(hideTooltipTimer.current);
        if (!hoverTarget) {
            hideTooltipTimer.current = setTimeout(() => setShowTooltip(null), 100);
            return;
        }
        if (hoverTarget === 'button' && !selectedOption) return;
        if (hoverTarget === 'button' && selectedOption && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            setTooltipCoords({ top: rect.top, left: rect.right + 4 });
            setShowTooltip('button');
        } else if (hoverTarget !== 'button') {
            const optButton = optionRefs.current.get(hoverTarget);
            if (optButton) {
                const rect = optButton.getBoundingClientRect();
                setTooltipCoords({ top: rect.top, left: rect.right + 4 });
                setShowTooltip(hoverTarget);
            }
        }
    }, [hoverTarget, selectedOption]);

    const dropdownMaxHeight = options.length > 5 ? 200 : 'auto';

    return (
        <div className={cn('space-y-2', disabled && 'opacity-40 grayscale pointer-events-none')}>
            <label className="text-xl font-semibold text-slate-700 capitalize leading-none ml-1">
                {label}
            </label>

            <div>
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    onMouseEnter={() => setHoverTarget('button')}
                    onMouseLeave={() => setHoverTarget(null)}
                    className={cn(
                        'w-full h-14 bg-white border-2 outline-none rounded-xl px-4 flex items-center justify-between transition-all duration-300',
                        'hover:border-brand-200 hover:shadow-md hover:-translate-y-0.5',
                        isOpen ? 'border-brand-700 shadow-lg ring-4 ring-brand-700/10' : 'border-slate-100'
                    )}
                >
                    <span className={cn('text-lg font-bold uppercase tracking-tight truncate', value ? 'text-brand-800' : 'text-slate-400')}>
                        {selectedOption ? selectedOption.name : `Select ${label}...`}
                    </span>
                    <ChevronDown
                        size={20}
                        className={cn('text-slate-400 transition-transform duration-300 shrink-0 ml-1', isOpen && 'rotate-180 text-brand-700')}
                    />
                </button>

                {/* Hover tooltip for button — positioned right */}
                {!disableTooltip && showTooltip === 'button' && selectedOption && createPortal(
                    <div
                        onMouseEnter={() => setHoverTarget('button')}
                        onMouseLeave={() => setHoverTarget(null)}
                        className="fixed z-[99999] px-2 py-1 bg-slate-700 text-slate-50 text-[10px] font-semibold rounded shadow-lg pointer-events-none whitespace-nowrap -translate-y-1/2"
                        style={{ top: tooltipCoords.top, left: tooltipCoords.left }}
                    >
                        {selectedOption.name}
                    </div>,
                    document.body
                )}

                {/* Portal Dropdown */}
                {isOpen && createPortal(
                    <>
                        <div
                            className="fixed inset-0 z-[9998] cursor-default bg-transparent"
                            onClick={() => setIsOpen(false)}
                        />
                        <div
                            className="fixed bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl shadow-2xl z-[9999] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 origin-top"
                            style={{ top: dropdownCoords.top + 2, left: dropdownCoords.left, width: dropdownCoords.width, maxHeight: dropdownMaxHeight }}
                        >
                            {/* Search Input */}
                            {options.length > 5 && (
                                <div className="p-2.5 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50 shrink-0">
                                    <Search size={16} className="text-slate-400 ml-1" />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-transparent border-none focus:ring-0 text-base font-medium text-slate-700 placeholder:text-slate-400 p-0 leading-none h-6"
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
                                            key={opt.id}
                                            ref={(el) => {
                                                if (el) optionRefs.current.set(opt.id, el);
                                            }}
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onChange(opt.id);
                                                setIsOpen(false);
                                            }}
                                            onMouseEnter={() => setHoverTarget(opt.id)}
                                            onMouseLeave={() => setHoverTarget(null)}
                                            className={cn(
                                                'w-full px-3 py-2.5 flex items-center justify-between group transition-all rounded-lg text-left mb-1',
                                                'hover:bg-brand-50/80',
                                                value === opt.id ? 'bg-brand-50' : 'bg-transparent'
                                            )}
                                        >
                                            <div className="flex flex-col items-start overflow-hidden min-w-0">
                                                <span className={cn(
                                                    'text-base font-semibold capitalize tracking-tight truncate w-full',
                                                    value === opt.id ? 'text-brand-700' : 'text-slate-600 group-hover:text-brand-800'
                                                )}>
                                                    {opt.name}
                                                </span>
                                                {opt.description && (
                                                    <span className="text-sm font-normal text-slate-400 truncate w-full mt-0.5">
                                                        {opt.description}
                                                    </span>
                                                )}
                                            </div>
                                            {value === opt.id && (
                                                <Check size={16} className="text-brand-700 flex-shrink-0 ml-1" />
                                            )}
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-3 py-4 text-center">
                                        <p className="text-base font-medium text-slate-400">No Results</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>,
                    document.body
                )}

                {/* Hover tooltip for dropdown items — positioned right */}
                {!disableTooltip && showTooltip && showTooltip !== 'button' && createPortal(
                    <div
                        onMouseEnter={() => setHoverTarget(showTooltip)}
                        onMouseLeave={() => setHoverTarget(null)}
                        className="fixed z-[99999] px-2 py-1 bg-slate-700 text-slate-50 text-[10px] font-semibold rounded shadow-lg pointer-events-none whitespace-nowrap -translate-y-1/2"
                        style={{ top: tooltipCoords.top, left: tooltipCoords.left }}
                    >
                        {filteredOptions.find(o => o.id === showTooltip)?.name}
                    </div>,
                    document.body
                )}
            </div>
        </div>
    );
};

export default Selector;
