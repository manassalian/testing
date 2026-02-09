import React from 'react';
import { Search } from 'lucide-react';
import TopKPIs from './TopKPIs/TopKPIs';
import DensityCloud from './DensityCloud/DensityCloud';
import ProductRegistry from './ProductRegistry/ProductRegistry';
import ProductLeadCard from './ProductLeadCard/ProductLeadCard';
import RiskSignalFeed from './RiskSignalFeed/RiskSignalFeed';
import GeoMatrix from './GeoMatrix/GeoMatrix';

interface Stage1BUProps {
    productsInBU: any[];
    timeWindow: string;
    updateScope: (key: string, id: string | null) => void;
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    adaptiveViewType: 'visual' | 'dense';
}

const Stage1BU: React.FC<Stage1BUProps> = ({
    productsInBU,
    timeWindow,
    updateScope,
    searchQuery,
    setSearchQuery,
    adaptiveViewType
}) => {
    return (
        <div className="grid grid-cols-12 gap-10 p-10 animate-in fade-in duration-700">
            {/* 1. Performance Overview Feature */}
            <div className="col-span-12">
                <TopKPIs />
            </div>

            <div className="col-span-12 lg:col-span-9 flex flex-col gap-10">
                {/* 2. Visual Distribution Feature */}
                <DensityCloud
                    products={productsInBU}
                    onProductClick={(id) => updateScope('productId', id)}
                    timeWindow={timeWindow}
                />

                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-4">
                            <h3 className="text-[14px] font-black text-slate-800 uppercase tracking-widest leading-none">Product Portfolio Stage</h3>
                            <div className="h-4 w-px bg-slate-200" />
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50/50 border border-indigo-100 px-3 py-1 rounded-full">
                                {productsInBU.length} IDENTIFIED TARGETS
                            </span>
                        </div>
                        <div className="relative group">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="FILTER PRODUCT LIST..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-9 w-64 bg-white/80 border border-slate-200 rounded-lg pl-10 pr-4 text-[11px] font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50/50 transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    {adaptiveViewType === 'visual' ? (
                        <div className="grid grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-500">
                            {productsInBU.map((p: any) => (
                                <ProductLeadCard key={p.id} product={p} onClick={() => updateScope('productId', p.id)} />
                            ))}
                        </div>
                    ) : (
                        <div className="h-[600px] flex animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <ProductRegistry products={productsInBU} onSelect={(id) => updateScope('productId', id)} />
                        </div>
                    )}
                </div>
            </div>

            <div className="col-span-12 lg:col-span-3 flex flex-col gap-10">
                {/* 3. Geographic Context Feature */}
                <GeoMatrix products={productsInBU} />

                {/* 4. Live Feed & Remediation Feature */}
                <RiskSignalFeed />
            </div>
        </div>
    );
};

export default Stage1BU;
