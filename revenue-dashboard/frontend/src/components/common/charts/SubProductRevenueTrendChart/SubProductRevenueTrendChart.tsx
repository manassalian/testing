import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SubProductRevenueTrendChart: React.FC = () => {
    const data = [
        { month: 'Jan', revenue: 720 }, { month: 'Feb', revenue: 750 },
        { month: 'Mar', revenue: 780 }, { month: 'Apr', revenue: 820 },
        { month: 'May', revenue: 860 }, { month: 'Jun', revenue: 890 }
    ];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs><linearGradient id="subRevTrend" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.4}/><stop offset="100%" stopColor="#10b981" stopOpacity={0.05}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fill="url(#subRevTrend)" dot={{ fill: '#10b981', r: 4, strokeWidth: 2, stroke: '#fff' }} />
            </AreaChart>
        </ResponsiveContainer>
    );
};
export default SubProductRevenueTrendChart;
