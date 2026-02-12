import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useRevenueStability } from '@/hooks';

interface Props {
    customerId?: string;
}

const RevenueStabilityBands: React.FC<Props> = ({ customerId }) => {
    const { data } = useRevenueStability(customerId);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="revBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Area dataKey="upper" stroke="none" fill="url(#revBand)" />
                <Area dataKey="revenue" stroke="#6366f1" strokeWidth={3} fill="transparent" />
                <Area dataKey="lower" stroke="none" fill="#fff" />
            </AreaChart>
        </ResponsiveContainer>
    );
};
export default RevenueStabilityBands;
