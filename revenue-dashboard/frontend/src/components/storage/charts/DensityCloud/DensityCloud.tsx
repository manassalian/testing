import React from 'react';
import PortfolioBeeswarm from '@/components/storage/widgets/PortfolioBeeswarm';

interface DensityCloudProps {
    products: any[];
    onProductClick: (id: string) => void;
    timeWindow: string;
}

const DensityCloud: React.FC<DensityCloudProps> = ({ products, onProductClick, timeWindow }) => (
    <div className="h-[380px] w-full bg-white/70 backdrop-blur-md border border-slate-200 rounded-[2.5rem] p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-widest">Portfolio Density Cloud</h3>
                <div className="h-4 w-px bg-slate-200" />
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Product Performance Distribution</p>
            </div>
        </div>
        <PortfolioBeeswarm products={products} onProductClick={onProductClick} timeWindow={timeWindow} />
    </div>
);

export default DensityCloud;
