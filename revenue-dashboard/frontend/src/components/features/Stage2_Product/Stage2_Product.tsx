import React from 'react';
import TopKPIs from './TopKPIs/TopKPIs';
import ModuleComposition from './ModuleComposition/ModuleComposition';
import TenureDistribution from '@/components/storage/components/TenureDistribution/TenureDistribution';
import { ModuleCrossSellMatrix, ModuleAdoptionFunnel } from './ModuleInsights';

interface Stage2ProductProps {
    productsInBU: any[];
    scope: any;
    subItems: any[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage2Product: React.FC<Stage2ProductProps> = ({
    productsInBU,
    scope,
    subItems,
    updateScope
}) => {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom duration-700 p-10">
            {/* 1. Header & Global Metrics for Product */}
            <TopKPIs />

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    {/* 2. Primary Composition Feature */}
                    <ModuleComposition items={subItems} onSelect={(id) => updateScope('subProductId', id)} />

                    {/* 3. Deep Analysis Matrix */}
                    <ModuleCrossSellMatrix subItems={subItems} />
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* 4. Adoption Analytics */}
                    <ModuleAdoptionFunnel subItems={subItems} />

                    {/* 5. Historical Retention Feature (Global) */}
                    <TenureDistribution />
                </div>
            </div>
        </div>
    );
};

export default Stage2Product;
