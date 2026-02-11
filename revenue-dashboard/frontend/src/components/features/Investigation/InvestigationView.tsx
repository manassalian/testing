import React, { useMemo, lazy, Suspense } from 'react';

// Lazy load Stage0 and Stage1 since they have heavy charts
const Stage0 = lazy(() => import('../Stage0_Portfolio/Stage0_Portfolio'));
const Stage1BU = lazy(() => import('../Stage1_BU/Stage1_BU'));

import Stage2Product from '../Stage2_Product/Stage2_Product';
import Stage3SubProduct from '../Stage3_SubProduct/Stage3_SubProduct';
import Stage4Item from '../Stage4_Item/Stage4_Item';
// Stage 5 is usually an overlay but could be a stage

// Loading skeleton for Stage0
const Stage0LoadingSkeleton = () => (
    <div className="pt-6 px-12 pb-8 animate-pulse">
        <div className="max-w-[2200px] mx-auto w-full space-y-4">
            <div className="h-8 bg-slate-200 rounded w-64 mb-4"></div>
            <div className="grid grid-cols-6 gap-4 mb-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-32 bg-slate-200 rounded-xl"></div>
                ))}
            </div>
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-6 h-64 bg-slate-200 rounded-xl"></div>
                <div className="col-span-3 h-64 bg-slate-200 rounded-xl"></div>
                <div className="col-span-3 h-64 bg-slate-200 rounded-xl"></div>
                <div className="col-span-6 h-96 bg-slate-200 rounded-xl"></div>
                <div className="col-span-6 h-96 bg-slate-200 rounded-xl"></div>
            </div>
        </div>
    </div>
);

interface InvestigationViewProps {
    scope: any;
    data: any; // Unified data bucket or individual props
    actions: any; // updateScope, etc.
}

const InvestigationView: React.FC<InvestigationViewProps> = ({ scope, data, actions }) => {
    // Stage Determination Logic
    const currentStageId = useMemo(() => {
        if (!scope.buId) return 0;
        if (!scope.productId) return 1;
        if (!scope.subProductId) return 2;
        if (!scope.itemId) return 3;
        return 4;
    }, [scope]);

    // This is the "Registry" in action
    switch (currentStageId) {
        case 0:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage0 onBUSelect={(id: string) => actions.updateScope('buId', id)} />
                </Suspense>
            );
        case 1:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage1BU
                        productsInBU={data.productsInBU}
                        timeWindow={data.timeWindow}
                        updateScope={actions.updateScope}
                        searchQuery={data.searchQuery}
                        setSearchQuery={actions.setSearchQuery}
                        adaptiveViewType={data.adaptiveViewType}
                    />
                </Suspense>
            );
        case 2:
            return (
                <Stage2Product
                    productsInBU={data.productsInBU}
                    scope={scope}
                    subItems={data.subItems}
                    updateScope={actions.updateScope}
                />
            );
        case 3:
            return (
                <Stage3SubProduct
                    subItems={data.subItems}
                    scope={scope}
                    productItems={data.productItems}
                    enrichedItemMetrics={data.enrichedItemMetrics}
                    updateScope={actions.updateScope}
                />
            );
        case 4:
            return (
                <Stage4Item
                    itemId={scope.itemId}
                    onCustomerSelect={actions.onCustomerSelect}
                />
            );
        default:
            return <div>Unknown Stage</div>;
    }
};

export default InvestigationView;
