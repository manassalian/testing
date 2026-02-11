import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useTicketRootCauses } from '@/hooks';

const TicketRootCauses: React.FC = () => {
    const { data } = useTicketRootCauses();
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={(entry) => entry.name}
                    labelLine={{ stroke: '#cbd5e1' }}
                >
                    {data.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default TicketRootCauses;
