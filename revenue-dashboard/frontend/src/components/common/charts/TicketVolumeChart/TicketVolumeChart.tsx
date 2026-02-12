import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTicketVolume } from '@/hooks';

interface ChartProps {
    mainProductName?: string;
}

const TicketVolumeChart: React.FC<ChartProps> = ({ mainProductName }) => {
    const { data } = useTicketVolume(mainProductName);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <defs>
                    <linearGradient id="ticketVolGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="product" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="volume" fill="url(#ticketVolGrad)" radius={[8, 8, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default TicketVolumeChart;
