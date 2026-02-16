import React from 'react';

const KPILoader: React.FC = () => {
    return (
        <div className="flex items-center justify-center p-2">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes kpi-spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .kpi-spinner {
                    animation: kpi-spin 1s linear infinite;
                }
                `
            }} />
            <div className="relative w-6 h-6 kpi-spinner">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-indigo-500 rounded-full"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: `rotate(${i * 45}deg) translate(8px) `,
                            opacity: 1 - (i * 0.1)
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default KPILoader;
