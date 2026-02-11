import React from 'react';
import { Globe } from 'lucide-react';
import GeoRiskHeatmap from '@/components/storage/components/GeoRiskHeatmap/GeoRiskHeatmap';

interface GeoMatrixProps {
    products: any[];
}

const GeoMatrix: React.FC<GeoMatrixProps> = ({ products }) => (
    <div className="bg-white/70 backdrop-blur-md border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h4 className="text-[12px] font-black text-slate-800 uppercase tracking-widest leading-none">Geo Performance Matrix</h4>
            <Globe size={14} className="text-indigo-400" />
        </div>
        <GeoRiskHeatmap products={products} />
    </div>
);

export default GeoMatrix;
