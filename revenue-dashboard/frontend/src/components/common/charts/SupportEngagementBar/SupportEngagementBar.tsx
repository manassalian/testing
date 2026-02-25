import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useSupportEngagement } from '@/hooks';

const CHANNEL_COLORS: Record<string, string> = {
    Email: '#6366f1',
    Phone: '#ef4444',
    Chat: '#f59e0b',
    Portal: '#10b981',
    Social: '#8b5cf6',
};

const SupportEngagementBar: React.FC = () => {
    const { data, channels } = useSupportEngagement();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                {channels.map(ch => (
                    <Bar key={ch} dataKey={ch} fill={CHANNEL_COLORS[ch] ?? '#94a3b8'} radius={[4, 4, 0, 0]} stackId="a" />
                ))}
            </BarChart>
        </ResponsiveContainer>
    );
};
export default SupportEngagementBar;
