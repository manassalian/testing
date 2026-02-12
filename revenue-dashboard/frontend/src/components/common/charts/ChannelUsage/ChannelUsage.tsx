import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

/**
 * ChannelUsage - Distribution of customer channels
 * Shows how customers are distributed across different channels
 */

interface ChannelUsageProps {
    height?: number | string;
}

const ChannelUsage: React.FC<ChannelUsageProps> = ({ height = '100%' }) => {
    // TODO: Replace with actual API call
    const data = [
        { name: 'Direct Sales', value: 342, color: '#3b82f6' },
        { name: 'Partner Network', value: 256, color: '#8b5cf6' },
        { name: 'Online Portal', value: 189, color: '#06b6d4' },
        { name: 'Reseller', value: 124, color: '#f59e0b' },
        { name: 'Other', value: 67, color: '#64748b' },
    ];

    const total = data.reduce((sum, entry) => sum + entry.value, 0);

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const percentage = ((payload[0].value / total) * 100).toFixed(1);
            return (
                <div className="bg-white px-4 py-2 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800">{payload[0].name}</p>
                    <p className="text-sm text-slate-600">
                        <span className="font-bold">{payload[0].value}</span> customers ({percentage}%)
                    </p>
                </div>
            );
        }
        return null;
    };

    const CustomLegend = ({ payload }: any) => {
        return (
            <div className="flex flex-wrap justify-center gap-3 pt-4">
                {payload.map((entry: any, index: number) => {
                    const percentage = ((entry.payload.value / total) * 100).toFixed(1);
                    return (
                        <div key={`legend-${index}`} className="flex items-center gap-1.5">
                            <div
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            />
                            <span className="text-xs font-semibold text-slate-700">
                                {entry.value} ({percentage}%)
                            </span>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="w-full h-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="45%"
                        innerRadius="50%"
                        outerRadius="75%"
                        paddingAngle={2}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend content={<CustomLegend />} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ChannelUsage;
