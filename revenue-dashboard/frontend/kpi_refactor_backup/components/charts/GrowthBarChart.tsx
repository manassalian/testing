import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';

interface Props {
    data: any[];
}

export const GrowthBarChart: React.FC<Props> = ({ data }) => {
    if (!data.length) return null;
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip
                    contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        fontSize: '12px'
                    }}
                />
                <Bar
                    dataKey="revenue"
                    fill="#8b5cf6"
                    radius={[4, 4, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
};
