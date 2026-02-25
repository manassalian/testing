import React from 'react';
import BusinessUnitCards from '@/components/common/widgets/BusinessUnitCards/BusinessUnitCards';

/**
 * BUCardsView - Business Unit Selection (New Stage 0 for Drill Down)
 *
 * Entry point for hierarchical drill-down navigation
 * - Shows authorized BU cards (filtered by useBusinessUnits hook)
 * - Subtle helper text
 * - Clean, focused design
 *
 * Note: BU authorization happens in useBusinessUnits hook
 */

interface BUCardsViewProps {
    onBUSelect: (buId: string) => void;
}

const BUCardsView: React.FC<BUCardsViewProps> = ({ onBUSelect }) => {
    return (
        <div className="pt-12 px-12 pb-8 animate-in fade-in duration-700">
            <div className="max-w-[2200px] mx-auto w-full">

                {/* Subtle header */}
                <div className="mb-8 text-center">
                    <p className="text-3xl text-slate-400 font-medium tracking-wide">
                        Choose a business unit to explore
                    </p>
                </div>

                {/* BU Cards */}
                <BusinessUnitCards onBUSelect={onBUSelect} />
            </div>
        </div>
    );
};

export default BUCardsView;
