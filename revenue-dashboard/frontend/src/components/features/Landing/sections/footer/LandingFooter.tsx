import React from 'react';

export const LandingFooter: React.FC = () => {
    return (
        <footer className="w-full bg-white border-t border-slate-200 py-4 px-6 relative z-50">
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6">
                {/* Brand / Copyright */}
                <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2 md:gap-4">
                    <span className="text-[13px] font-black tracking-widest text-slate-900 uppercase">
                        EG Insights
                    </span>
                    <span className="text-slate-600 text-sm">
                        &copy; {new Date().getFullYear()} All rights reserved.
                    </span>
                </div>

            </div>
        </footer>
    );
};
