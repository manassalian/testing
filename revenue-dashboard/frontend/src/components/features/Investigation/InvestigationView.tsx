import React, { useMemo, lazy, Suspense, useEffect } from 'react';
import { useActiveStageStore } from '@/store/activeStageStore';

// Lazy load all stages
const OverallPortfolio = lazy(() => import('../OverallPortfolio/OverallPortfolio'));
const BUCardsView = lazy(() => import('../DrillDown/BUCardsView'));
const Stage1BU = lazy(() => import('../Stage1_BU/Stage1_BU'));
const Stage2Product = lazy(() => import('../Stage2_Product/Stage2_Product'));
const Stage3SubProduct = lazy(() => import('../Stage3_SubProduct/Stage3_SubProduct'));
const Stage4Item = lazy(() => import('../Stage4_Item/Stage4_Item'));
// Stage 5 is usually an overlay but could be a stage

import { Product } from '@/hooks/useProductsInBU';
import { SubProduct } from '@/hooks/useSubProducts';
import { ProductItem } from '@/hooks/useProductItems';
import { CustomerData } from '@/hooks/useTopCustomers';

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

interface InvestigationScope {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemId?: string | null;
}

interface InvestigationData {
    productsInBU: Product[];
    timeWindow: string;
    searchQuery: string;
    adaptiveViewType: 'visual' | 'dense';
    subItems: SubProduct[];
    productItems: ProductItem[];
    enrichedItemMetrics: any;
}

interface InvestigationActions {
    updateScope: (key: any, value: string | null) => void;
    setSearchQuery: (query: string) => void;
    onCustomerSelect: (customer: CustomerData) => void;
}

interface InvestigationViewProps {
    activeView: 'portfolio' | 'drilldown';
    scope: InvestigationScope;
    data: InvestigationData;
    actions: InvestigationActions;
}

const InvestigationView: React.FC<InvestigationViewProps> = ({ activeView, scope, data, actions }) => {
    const setActiveStage = useActiveStageStore(state => state.setActiveStage);

    // ✅ FIXED: Hooks MUST be called unconditionally at the top level
    // Calculate currentStageId for drill-down mode
    const currentStageId = useMemo(() => {
        if (activeView === 'portfolio') return -1; // Special value for portfolio
        if (!scope.buId) return 0;
        if (!scope.productId) return 1;
        if (!scope.subProductId) return 2;
        if (!scope.itemId) return 3;
        return 4;
    }, [activeView, scope]);

    // Set active stage based on activeView and currentStageId
    useEffect(() => {
        if (activeView === 'portfolio') {
            setActiveStage('overall');
            return;
        }

        // Drill-down mode: set stage based on currentStageId
        const stageMap = {
            0: null,                // BU Cards (no specific level)
            1: 'bu' as const,       // BU level
            2: 'product' as const,  // Product level
            3: 'sub_product' as const, // Sub-Product level
            4: 'product_item' as const // Product Item level
        };
        setActiveStage(stageMap[currentStageId as keyof typeof stageMap] || null);
    }, [activeView, currentStageId, setActiveStage]);

    // Overall Portfolio mode - show aggregate view only
    if (activeView === 'portfolio') {
        return (
            <Suspense fallback={<Stage0LoadingSkeleton />}>
                <OverallPortfolio />
            </Suspense>
        );
    }

    // Drill Down mode - hierarchical navigation

    // Drill Down stage registry
    switch (currentStageId) {
        case 0:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <BUCardsView onBUSelect={(id: string) => actions.updateScope('buId', id)} />
                </Suspense>
            );
        case 1:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage1BU
                        buId={scope.buId}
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
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage2Product
                        productsInBU={data.productsInBU}
                        scope={scope}
                        subItems={data.subItems}
                        updateScope={actions.updateScope}
                    />
                </Suspense>
            );
        case 3:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage3SubProduct
                        subItems={data.subItems}
                        scope={scope}
                        productItems={data.productItems}
                        enrichedItemMetrics={data.enrichedItemMetrics}
                        updateScope={actions.updateScope}
                    />
                </Suspense>
            );
        case 4:
            return (
                <Suspense fallback={<Stage0LoadingSkeleton />}>
                    <Stage4Item
                        itemId={scope.itemId}
                        onCustomerSelect={actions.onCustomerSelect}
                    />
                </Suspense>
            );
        default:
            return <div>Unknown Stage</div>;
    }
};

export default InvestigationView;
