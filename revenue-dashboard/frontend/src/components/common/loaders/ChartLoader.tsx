import React from 'react';

const ChartLoader: React.FC = () => {
    return (
        <div className="w-full h-full min-h-[150px] flex items-center justify-center bg-slate-50/50 rounded-xl">
            <style dangerouslySetInnerHTML={{
                __html: `
                    @keyframes chart-bounce {
                        0%, 100% { transform: translateY(0); opacity: 0.5; }
                        50% { transform: translateY(-8px); opacity: 1; }
                    }
                    .chart-dot {
                        animation: chart-bounce 0.6s infinite ease-in-out;
                    }
                `}} />
            <div className="flex gap-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full chart-dot" style={{ animationDelay: '0s' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full chart-dot" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full chart-dot" style={{ animationDelay: '0.2s' }} />
            </div>
        </div>
    );
};

export default ChartLoader;
