import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ResolutionBySeverityChart: React.FC = () => {
    const data = [
        { severity: 'Low', time: 2.5 },
        { severity: 'Medium', time: 5.2 },
        { severity: 'High', time: 8.7 }
    ];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <defs><linearGradient id="resTimeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a78bfa"/><stop offset="100%" stopColor="#8b5cf6"/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="severity" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Hours', angle: -90, position: 'insideLeft', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="time" fill="url(#resTimeGrad)" radius={[8, 8, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ResolutionBySeverityChart;
