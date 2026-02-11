import React from 'react';
import TopKPIs from './TopKPIs/TopKPIs';
import ItemLevelDistribution from './ItemLevelDistribution/ItemLevelDistribution';
import { ItemChurnRiskDashboard, ItemPerformanceLeaderboard } from './ItemInsights';
import TenureDistribution from '@/components/storage/components/TenureDistribution/TenureDistribution';

interface Stage3SubProductProps {
    subItems: any[];
    scope: any;
    productItems: any[];
    enrichedItemMetrics: any[];
    updateScope: (key: string, id: string | null) => void;
}

const Stage3SubProduct: React.FC<Stage3SubProductProps> = ({
    subItems,
    scope,
    productItems,
    enrichedItemMetrics,
    updateScope
}) => {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom duration-700 p-10">
            {/* 1. Module Context Header */}
            <TopKPIs />

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    {/* 2. Item Performance Distribution */}
                    <ItemLevelDistribution items={productItems} onSelect={(id: string) => updateScope('itemId', id)} />

                    {/* 3. Risk Intelligence Feature */}
                    <ItemChurnRiskDashboard items={enrichedItemMetrics} onItemSelect={(id: string) => updateScope('itemId', id)} />
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* 4. Cohort Retention (Global) */}
                    <TenureDistribution />

                    {/* 5. Performance Ranking Feature */}
                    <ItemPerformanceLeaderboard items={enrichedItemMetrics} onItemSelect={(id: string) => updateScope('itemId', id)} />
                </div>
            </div>
        </div>
    );
};

export default Stage3SubProduct;
