import React from 'react';

/**
 * KPILoader — a clean arc-spinner that rotates on a fixed center axis.
 * Uses the brand indigo palette: solid arc head fading to transparent tail.
 */
const KPILoader: React.FC = () => (
    <div className="flex items-center justify-center p-2">
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="animate-spin"
            style={{ animationDuration: '900ms', animationTimingFunction: 'linear' }}
        >
            {/* Track — faint indigo ring */}
            <circle
                cx="12" cy="12" r="9"
                stroke="rgba(99,102,241,0.12)"
                strokeWidth="2.5"
            />
            {/* Arc — indigo head with transparent tail via stroke-dasharray */}
            <circle
                cx="12" cy="12" r="9"
                stroke="url(#kpi-arc-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="20 36.5"
                strokeDashoffset="0"
            />
            <defs>
                <linearGradient id="kpi-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(99,102,241,0)" />
                    <stop offset="100%" stopColor="rgba(99,102,241,1)" />
                </linearGradient>
            </defs>
        </svg>
    </div>
);

export default KPILoader;
