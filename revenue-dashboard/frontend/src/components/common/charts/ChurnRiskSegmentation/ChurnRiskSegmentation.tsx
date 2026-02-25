import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useChurnRiskSegmentation } from '@/hooks';

const ChurnRiskSegmentation: React.FC = () => {
    const { data } = useChurnRiskSegmentation();

    return (
        <div className="flex flex-col h-full justify-center items-center">
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={4} stroke="#fff" strokeWidth={2}>
                        {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-3 mt-2">
                {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs font-semibold text-slate-700">{item.name} ({item.value})</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ChurnRiskSegmentation;
