import React from 'react';
import TenureHistogram from '@/components/features/Stage4_Item/TenureHistogram/TenureHistogram';

const TenureDistribution: React.FC = () => (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-slate-200 shadow-sm">
        <h4 className="text-[12px] font-black text-slate-800 uppercase tracking-widest mb-6 leading-none">Global Tenure Distribution</h4>
        <TenureHistogram />
    </div>
);

export default TenureDistribution;
