import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export const GovernanceAccess: React.FC = () => {
    const { login } = useAuth();

    return (
        <div className="w-full py-12 md:py-16 px-6 relative z-10 overflow-hidden">
            <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center gap-12 relative z-10">

                <div className="flex flex-col gap-6">
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        Governance & Access
                    </h2>

                    <div className="flex flex-col gap-5">
                        <p className="text-lg md:text-xl font-medium text-slate-300 leading-relaxed">
                            Visibility is aligned to organizational responsibility.
                        </p>
                        <p className="text-base md:text-lg text-slate-400 leading-relaxed">
                            Role-based access constrains analytics to assigned divisions, business units, products, and customers within the platform hierarchy — ensuring performance data remains contextually contained.
                        </p>
                    </div>
                </div>

                <div className="pt-8">
                    <button
                        onClick={() => login()}
                        className="w-48 flex justify-center items-center bg-white text-brand-900 rounded-[16px] font-black text-[9px] uppercase tracking-[0.2em] hover:bg-slate-50 transition-all shadow-[0_12px_28px_-8px_rgba(255,255,255,0.12)] hover:shadow-[0_16px_36px_-12px_rgba(255,255,255,0.22)] active:scale-95 group relative overflow-hidden h-11"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-900/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                        <span className="relative z-10">Log in via SSO</span>
                    </button>
                </div>

            </div>
        </div>
    );
};
