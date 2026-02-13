import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';

interface Props {
    data: any[];
}

export const TicketLineChart: React.FC<Props> = ({ data }) => {
    if (!data.length) return null;
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip
                    contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        fontSize: '12px'
                    }}
                />
                <Line
                    type="monotone"
                    dataKey="tickets"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};
