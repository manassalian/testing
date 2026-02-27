import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useChannelUsage } from '@/hooks/useChannelUsage';
import { ChartLoader } from '@/components/common';

/**
 * ChannelUsage - Distribution of support case contact channels
 * Shows how support tickets are distributed across different channels
 * Data Source: POST /support_case/metric-report?level=bu&metric_name=contact_channel
 * Filters by: Business Unit and Date Range
 */

interface ChannelUsageProps {
    divisionName?: string | null;
    buId?: string | null;
    productName?: string | null;
    subProductName?: string | null;
    itemProductName?: string | null;
    height?: number | string;
}

// Channel color mapping
// Channel color mapping matching brand theme
const CHANNEL_COLORS: Record<string, string> = {
    'Email': '#03045e',       // brand-900 (darkest)
    'Phone': '#023e8a',       // brand-800
    'Web Portal': '#0077b6',  // brand-700
    'Chat': '#0096c7',        // brand-600
    'Mobile App': '#00b4d8',  // brand-500
    'Social Media': '#48cae4', // brand-400
    'Other': '#94a3b8',       // Slate for other
};

const ChannelUsage: React.FC<ChannelUsageProps> = ({ divisionName, buId, productName, subProductName, itemProductName, height = '100%' }) => {
    const { data: channelData, totalTickets, isLoading, error } = useChannelUsage(divisionName, buId, productName, subProductName, itemProductName);

    // Transform to chart format and filter out zeros
    const data = channelData
        .map(item => ({
            name: item.channel,
            value: item.count,
            color: CHANNEL_COLORS[item.channel] || '#64748b'
        }))
        .filter(item => item.value > 0);

    const total = totalTickets;

    // Loading state
    if (isLoading) {
        return <ChartLoader />;
    }

    // Error state
    if (error) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">Failed to load data</p>
                    <p className="text-xs text-slate-500">Please try again later</p>
                </div>
            </div>
        );
    }

    // Empty state
    if (!data || data.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">No channel data</p>
                    <p className="text-xs text-slate-500">No support cases found for the selected filters</p>
                </div>
            </div>
        );
    }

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
        <div className="relative w-full h-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="45%"
                        innerRadius="55%"
                        outerRadius="80%"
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
