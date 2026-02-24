import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export const LandingHeader: React.FC = () => {
    const { login } = useAuth();

    return (
        <header className="fixed top-0 left-0 w-full h-[72px] border-b border-slate-200/50 bg-white/90 backdrop-blur-xl z-50">
            <div className="w-full h-full max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">

                {/* Left Section */}
                <div className="flex items-center gap-1">
                    <img src="/assets/logo.png" alt="Insights Logo" className="w-12 h-12 object-contain" />
                    <span className="text-[18px] font-black tracking-widest text-brand-999 uppercase">
                        EG Insights
                    </span>
                </div>

                {/* Center Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#home" className="text-[13.5px] font-semibold text-slate-600 hover:text-brand-900">Home</a>
                    <a href="#strategic-outcomes" className="text-[13.5px] font-semibold text-slate-600 hover:text-brand-900">Strategic Outcomes</a>
                    <a href="#system-capabilities" className="text-[13.5px] font-semibold text-slate-600 hover:text-brand-900">System Capabilities</a>
                    <a href="#governance" className="text-[13.5px] font-semibold text-slate-600 hover:text-brand-900">Governance</a>
                </nav>

                {/* Right Section */}
                <div className="flex items-center">
                    <button
                        onClick={() => login()}
                        className="w-40 h-10 flex justify-center items-center bg-brand-900 text-white rounded-[16px] font-black text-[9px] uppercase tracking-[0.2em] hover:bg-brand-800 transition-all shadow-sm active:scale-95 group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                        <span className="relative z-10">Log in via SSO</span>
                    </button>
                </div>

            </div>
        </header>
    );
};
