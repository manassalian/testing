import React from 'react';
import DivisionCards from '@/components/common/widgets/DivisionCards/DivisionCards';

/**
 * DivisionCardsView - Division Selection (New Stage -1 for Drill Down)
 *
 * Entry point for hierarchical drill-down navigation
 * - Shows division cards (filtered by useDivisions hook)
 * - Subtle helper text
 * - Clean, focused design
 *
 * Note: Division authorization happens in useDivisions hook
 */

interface DivisionCardsViewProps {
    onDivisionSelect: (divisionName: string) => void;
}

const DivisionCardsView: React.FC<DivisionCardsViewProps> = ({ onDivisionSelect }) => {
    return (
        <div className="min-h-[80vh] px-12 flex flex-col items-center justify-center animate-in fade-in duration-700">
            <div className="max-w-[2200px] w-full">

                {/* Subtle header */}
                <div className="mb-10 text-center">
                    <p className="text-3xl text-slate-400 font-medium tracking-wide">
                        Choose a division to explore
                    </p>
                </div>

                {/* Division Cards */}
                <DivisionCards onDivisionSelect={onDivisionSelect} />
            </div>
        </div>
    );
};

export default DivisionCardsView;
