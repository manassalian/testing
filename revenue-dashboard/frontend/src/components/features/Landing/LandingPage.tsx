import React, { useRef } from 'react';
import { AnimatedGrid } from './infrastructure/AnimatedGrid';
import { HeroSurface } from './sections/hero/HeroSurface';
import { StrategicOutcomes } from './sections/strategic-outcomes/StrategicOutcomes';
import { CoreCapabilitiesPlane } from './sections/capabilities/CoreCapabilitiesPlane';
import { GovernanceAccess } from './sections/governance/GovernanceAccess';
import { LandingHeader } from './sections/header/LandingHeader';
import { LandingFooter } from './sections/footer/LandingFooter';


export const LandingPage: React.FC = () => {
    const cardRef = useRef<HTMLDivElement>(null);
    const govRef = useRef<HTMLElement>(null);

    return (
        <div
            className="relative min-h-screen w-full overflow-x-hidden overflow-y-auto isolate font-sans selection:bg-indigo-50 selection:text-indigo-900"
            style={{ backgroundColor: '#f4f5fc' }}
        >
            {/* Base Layer: Infrastructure */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <AnimatedGrid cardRef={cardRef} />
            </div>



            {/* Z=0: Subtle Base Mask (Existing) */}
            <div
                className="fixed inset-0 z-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 60% 55% at 50% 50%, transparent 20%, rgba(244,245,252,0.6) 100%)',
                }}
            />

            {/* Scroll Context (Z=10+) */}
            <div className="relative z-10 w-full flex flex-col items-center">

                {/* Top System Header */}
                <LandingHeader />

                {/* Layer 1: Exposing the Grid */}
                <section id="home" className="relative w-full min-h-[90vh] flex flex-col items-center justify-start pt-48 pb-20 scale-90 md:scale-95 transform-gpu origin-top">
                    <HeroSurface cardRef={cardRef} />
                </section>

                {/* Layer 2: Open Surface over Grid */}
                <section className="relative w-full max-w-4xl mx-auto mt-20 pb-24 px-6 lg:px-0">
                    <StrategicOutcomes />
                </section>

                {/* Layer 3: Main Architectural Plane */}
                <section className="relative w-full z-20 pb-12">
                    <CoreCapabilitiesPlane />
                </section>

                {/* Layer 4: Governance & Access Anchor */}
                <section id="governance" ref={govRef} className="relative w-full z-30 bg-brand-950 scroll-mt-[72px]">
                    {/* Inverted Layer: Top-level Governance Mask (Behind text, over bg) */}
                    <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen overflow-hidden">
                        <div className="fixed inset-0">
                            <AnimatedGrid cardRef={cardRef} maskRef={govRef} inverted />
                        </div>
                    </div>
                    <GovernanceAccess />
                </section>

                {/* Footer Section */}
                <LandingFooter />





            </div>
        </div>
    );
};
