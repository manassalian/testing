import React, { useMemo } from 'react';
import Stage0 from '../Stage0_Portfolio/Stage0_Portfolio';
import Stage1BU from '../Stage1_BU/Stage1_BU';
import Stage2Product from '../Stage2_Product/Stage2_Product';
import Stage3SubProduct from '../Stage3_SubProduct/Stage3_SubProduct';
import Stage4Item from '../Stage4_Item/Stage4_Item';
// Stage 5 is usually an overlay but could be a stage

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
            return <Stage0 onBUSelect={(id: string) => actions.updateScope('buId', id)} />;
        case 1:
            return (
                <Stage1BU
                    productsInBU={data.productsInBU}
                    timeWindow={data.timeWindow}
                    updateScope={actions.updateScope}
                    searchQuery={data.searchQuery}
                    setSearchQuery={actions.setSearchQuery}
                    adaptiveViewType={data.adaptiveViewType}
                />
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
