import React from 'react';

export const StrategicOutcomes: React.FC = () => {
    return (
        <div className="w-full flex flex-col gap-12 relative z-10">
            {/* Subtle surface mask to prevent grid interference without looking like a card */}
            <div className="absolute inset-0 -mx-10 -my-10 bg-white/20 backdrop-blur-[2px] rounded-3xl -z-10 pointer-events-none" />

            {/* Section Header */}
            <div id="strategic-outcomes" className="w-full scroll-mt-[120px]">
                <h2 className="text-[15px] font-bold tracking-[0.2em] uppercase text-slate-500">Strategic Outcomes</h2>
            </div>

            {/* Main Layout */}
            <div className="w-full flex flex-col gap-14">

                {/* Dominant Outcome Block */}
                <div className="w-full max-w-2xl flex flex-col gap-4">
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-brand-900 tracking-tight leading-tight">
                        Structural Performance Stability
                    </h3>
                    <p className="text-base md:text-lg font-medium text-slate-600 leading-relaxed max-w-prose">
                        Align revenue performance, churn exposure, and operational signals across the organization — enabling proactive correction before issues scale across the organizational structure.
                    </p>
                </div>

                {/* Supporting Pillars Grid */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">

                    {/* Pillar 1 */}
                    <div className="flex flex-col gap-3 max-w-sm">
                        <h4 className="text-lg font-bold text-brand-800">Cross-Level Benchmarking</h4>
                        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                            Compare performance across divisions and business units, trace variance to specific products or customer segments, and evaluate performance drift across the hierarchy.
                        </p>
                    </div>

                    {/* Pillar 2 */}
                    <div className="flex flex-col gap-3 max-w-sm">
                        <h4 className="text-lg font-bold text-brand-800">Organizational Responsibility</h4>
                        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                            Clarify performance responsibility at each level of the organization, from division to customer, identifying exactly where outcomes originate.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};
