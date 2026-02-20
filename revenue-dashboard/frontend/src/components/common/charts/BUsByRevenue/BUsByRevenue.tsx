import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useBUsInDivision } from '@/hooks/hierarchy/useBUsInDivision';
import { formatRevenue } from '@/utils/formatters';
import { ChartLoader } from '@/components/common/loaders';

interface BUsByRevenueProps {
    divisionName: string | null;
    height?: string | number;
    onBUSelect?: (buId: string) => void;
}

const BUsByRevenue: React.FC<BUsByRevenueProps> = ({ divisionName, height = 400, onBUSelect }) => {
    const { data: busInDivision } = useBUsInDivision(divisionName);

    if (!divisionName) {
        return <div className="flex items-center justify-center h-full text-slate-500">Select a division to view data</div>;
    }

    if (busInDivision.length === 0) {
        return (
            <div className="flex items-center justify-center h-full">
                <ChartLoader />
            </div>
        );
    }

    // Get top 10 BUs by revenue
    const topBUs = busInDivision
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 10)
        .map(bu => ({
            name: bu.name,
            revenue: bu.revenue,
            id: bu.id
        }));

    const colors = [
        '#10b981', // emerald
        '#06b6d4', // cyan
        '#6366f1', // indigo
        '#8b5cf6', // violet
        '#d946ef', // fuchsia
        '#ec4899', // pink
        '#f43f5e', // rose
        '#f97316', // orange
        '#eab308', // yellow
        '#84cc16', // lime
    ];

    return (
        <ResponsiveContainer width="100%" height={height}>
            <BarChart
                data={topBUs}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 200, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={190} tick={{ fontSize: 12 }} />
                <Tooltip
                    formatter={(value: any) => formatRevenue(value)}
                    contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '0.5rem',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                />
                <Bar
                    dataKey="revenue"
                    fill="#06b6d4"
                    onClick={(data) => onBUSelect?.(data.id)}
                    cursor={onBUSelect ? 'pointer' : 'default'}
                    radius={[0, 8, 8, 0]}
                >
                    {topBUs.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default BUsByRevenue;
