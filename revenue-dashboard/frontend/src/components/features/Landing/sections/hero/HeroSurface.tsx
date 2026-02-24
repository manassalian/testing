import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export const HeroSurface: React.FC<{ cardRef: React.RefObject<HTMLDivElement | null> }> = ({ cardRef }) => {
    const { login } = useAuth();

    return (
        <div className="w-full flex flex-col items-center justify-center gap-10 md:gap-14">

            {/* Declarative Headline Block */}
            <div className="w-full max-w-4xl text-center flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">

                {/* Main Headline */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-900 tracking-tight leading-tight mb-8">
                    Enterprise Performance Analytics Platform
                </h1>

                {/* Subline */}
                <p className="max-w-2xl text-lg md:text-xl font-medium text-slate-600 leading-relaxed mb-8">
                    EG Insights is an unified enterprise dashboard tracking revenue, churn exposure, and support impact across every organizational layer.
                </p>

                {/* Hierarchical Scope */}
                <div className="text-xl md:text-2xl font-bold text-brand-800 tracking-tight">
                    Division → Business Unit → Product → Customer
                </div>
            </div>

            {/* SSO Login Action */}
            <div ref={cardRef} className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 z-10 pt-4">
                <button
                    onClick={() => login()}
                    className="w-48 flex justify-center items-center bg-brand-900 text-white rounded-[16px] font-black text-[9px] uppercase tracking-[0.2em] hover:bg-brand-800 transition-all shadow-[0_12px_28px_-8px_rgba(3,4,94,0.32)] hover:shadow-[0_16px_36px_-12px_rgba(3,4,94,0.42)] active:scale-95 group relative overflow-hidden h-11"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                    <span className="relative z-10">Log in via SSO</span>
                </button>
            </div>

        </div>
    );
};
