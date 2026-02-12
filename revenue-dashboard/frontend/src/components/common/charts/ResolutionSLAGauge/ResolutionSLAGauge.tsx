import React from 'react';
import { useResolutionSLA } from '@/hooks';

const ResolutionSLAGauge: React.FC = () => {
    const { percentage } = useResolutionSLA();

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <div className="relative w-32 h-32">
                <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray={`${percentage * 2.827} 282.7`} transform="rotate(-90 50 50)" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-black text-slate-800">{percentage}%</span>
                </div>
            </div>
            <p className="text-sm font-semibold text-slate-600 mt-4">SLA Compliance</p>
        </div>
    );
};
export default ResolutionSLAGauge;
