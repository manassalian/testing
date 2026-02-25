import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useCustomerRevenueTimeline } from '@/hooks';

interface CustomerRevenueTimelineProps {
    customerId?: string;
}

const CustomerRevenueTimeline: React.FC<CustomerRevenueTimelineProps> = ({ customerId }) => {
    const { data } = useCustomerRevenueTimeline(customerId);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <defs><linearGradient id="custRevLine" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#059669" /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Line type="monotone" dataKey="revenue" stroke="url(#custRevLine)" strokeWidth={3} dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }} />
            </LineChart>
        </ResponsiveContainer>
    );
};
export default CustomerRevenueTimeline;
