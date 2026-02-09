import React from 'react';

interface MicroBarProps {
    val: number;
    color?: string;
}

const MicroBar: React.FC<MicroBarProps> = ({ val, color = "bg-indigo-500" }) => (
    <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
        <div
            className={`h-full ${color} rounded-full transition-all duration-700`}
            style={{ width: `${Math.min(100, val)}%` }}
        />
    </div>
);

export default MicroBar;
