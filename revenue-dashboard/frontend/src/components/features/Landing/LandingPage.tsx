import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export const LandingPage: React.FC = () => {
    const { login, loginAsGuest } = useAuth();

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-sans selection:bg-indigo-50 selection:text-indigo-900">
            {/* Minimalist Container */}
            <div className="w-full max-w-[320px] flex flex-col items-center space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Logo & Name Section */}
                <div className="flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-white rounded-[28px] flex items-center justify-center shadow-2xl shadow-indigo-100/50 p-4">
                        <img src="/assets/logo.png" alt="Insights Logo" className="w-full h-full object-contain" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-4xl font-[900] text-slate-900 tracking-tighter uppercase italic">Insights</h1>
                        <div className="h-1 w-12 bg-indigo-500 mx-auto mt-2 rounded-full opacity-20" />
                    </div>
                </div>

                {/* Vertical Action Stack */}
                <div className="w-full flex flex-col items-center gap-3">
                    <button
                        onClick={() => {
                            console.log('Login button clicked in LandingPage');
                            login();
                        }}
                        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                        Login
                    </button>

                    <button
                        onClick={loginAsGuest}
                        className="w-full py-4 bg-white text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border border-slate-100 hover:bg-slate-50 transition-all active:scale-95"
                    >
                        Guest Mode
                    </button>
                </div>
            </div>

            {/* Subtle Version/Status Indicator */}
            <div className="fixed bottom-8 flex items-center gap-2 opacity-20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">System Active</span>
            </div>
        </div>
    );
};
