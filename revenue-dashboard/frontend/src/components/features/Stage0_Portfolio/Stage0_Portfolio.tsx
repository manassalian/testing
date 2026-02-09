import React from 'react';
import RegionDistribution from './RegionDistribution/RegionDistribution';
import BUGrid from './BUGrid/BUGrid';
import TopKPIs from './TopKPIs/TopKPIs';

interface Stage0PortfolioProps {
    onBUSelect: (buId: string) => void;
}

const HIERARCHY_DATA = [
    {
        id: 'bu-construction',
        name: 'EG Construction',
        revenue: '$45.2M',
        risk: '12.4%',
        customers: 1240,
        trend: 'up',
        color: 'indigo'
    },
    {
        id: 'bu-energy',
        name: 'EG Energy Management',
        revenue: '$28.1M',
        risk: '8.2%',
        customers: 850,
        trend: 'down',
        color: 'emerald'
    },
    {
        id: 'bu-healthcare',
        name: 'EG Healthcare',
        revenue: '$62.5M',
        risk: '15.7%',
        customers: 2100,
        trend: 'up',
        color: 'rose'
    },
    {
        id: 'bu-fm',
        name: 'Facility Management',
        revenue: '$19.4M',
        risk: '5.1%',
        customers: 420,
        trend: 'stable',
        color: 'slate'
    }
];

const Stage0Portfolio: React.FC<Stage0PortfolioProps> = ({ onBUSelect }) => {
    return (
        <div className="flex-1 flex flex-col p-12 overflow-y-auto custom-scrollbar animate-in fade-in duration-700 pastel-grid">
            <div className="max-w-[1400px] mx-auto w-full space-y-12">

                {/* Header Section */}
                <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                    <div className="space-y-4">
                        <h1 className="text-5xl font-black text-slate-800 tracking-tighter uppercase leading-none">
                            Portfolio Operating System
                        </h1>
                    </div>
                </div>

                {/* Top Level KPIs */}
                <TopKPIs />

                <div className="grid grid-cols-12 gap-10">
                    {/* Left: Regional Distribution Feature (1/3) */}
                    <div className="col-span-12 lg:col-span-4 h-full">
                        <RegionDistribution />
                    </div>

                    {/* Right: Business Unit Grid Feature */}
                    <div className="col-span-12 lg:col-span-8">
                        <BUGrid data={HIERARCHY_DATA} onBUSelect={onBUSelect} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Stage0Portfolio;
