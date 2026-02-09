import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectorProps {
    label: string;
    value: string | null;
    options: any[];
    onChange: (val: string) => void;
    disabled?: boolean;
}

const Selector: React.FC<SelectorProps> = ({ label, value, options, onChange, disabled }) => (
    <div className={`space-y-1.5 ${disabled ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{label}</label>
        <div className="relative group">
            <select
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-9 bg-white border border-slate-200 rounded px-3 text-[11px] font-bold text-slate-900 appearance-none focus:outline-none focus:border-indigo-200 transition-colors cursor-pointer"
            >
                <option value="">Select {label}...</option>
                {options.map((opt: any) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
    </div>
);

export default Selector;
