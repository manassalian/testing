import React from 'react';
import { Mail } from 'lucide-react';

export const LandingFooter: React.FC = () => {
    return (
        <footer className="w-full bg-white border-t border-slate-200 py-6 px-6 relative z-50">
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Left: Brand / Copyright */}
                <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2 md:gap-4">
                    <span className="text-[14px] font-black tracking-widest text-brand-900 uppercase">
                        EG Insights
                    </span>
                    <span className="text-slate-500 text-[12px] font-medium">
                        &copy; {new Date().getFullYear()} All rights reserved.
                    </span>
                </div>

                {/* Right: Credits & Contact */}
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-[13px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                        <span className="font-medium tracking-wide text-slate-400">Powered by</span>
                        <span className="font-bold text-slate-800 tracking-tight">AI COE</span>
                    </div>

                    <div className="hidden md:block w-px h-3 bg-slate-200" />

                    <a
                        href="mailto:usr_aicoe@eg.dk"
                        className="flex items-center gap-2 group transition-all duration-300"
                    >
                        <Mail size={14} className="text-slate-400 group-hover:text-brand-500 transition-colors duration-300" />
                        <span className="font-medium text-slate-500 group-hover:text-brand-700 transition-colors duration-300 group-hover:underline decoration-brand-200 underline-offset-4">
                            usr_aicoe@eg.dk
                        </span>
                    </a>
                </div>

            </div>
        </footer>
    );
};
