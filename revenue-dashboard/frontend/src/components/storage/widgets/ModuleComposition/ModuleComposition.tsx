import React from 'react';
import MosaicGrid from '@/components/storage/components/MosaicGrid/MosaicGrid';

interface ModuleCompositionProps {
    items: any[];
    onSelect: (id: string) => void;
}

const ModuleComposition: React.FC<ModuleCompositionProps> = ({ items, onSelect }) => (
    <div className="space-y-6">
        <div className="flex justify-between items-center px-1">
            <h3 className="text-[14px] font-black text-slate-800 uppercase tracking-widest leading-none">Module Composition</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue vs. Risk Density</p>
        </div>
        <div className="h-[500px] w-full bg-white/70 backdrop-blur-md rounded-3xl shadow-sm border border-slate-200 p-8">
            <MosaicGrid items={items} onSelect={onSelect} />
        </div>
    </div>
);

export default ModuleComposition;
