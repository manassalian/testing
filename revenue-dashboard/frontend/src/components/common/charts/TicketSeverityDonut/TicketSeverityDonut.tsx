import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const TicketSeverityDonut: React.FC = () => {
    const data = [
        { name: 'Low', value: 85 },
        { name: 'Medium', value: 32 },
        { name: 'High', value: 7 }
    ];
    const colors = ['#10b981', '#f59e0b', '#ef4444'];

    return (
        <div className="flex flex-col h-full justify-center items-center">
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} stroke="#fff" strokeWidth={2}>
                        {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2">
                {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i] }} />
                        <span className="text-xs font-semibold text-slate-700">{item.name} ({item.value})</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default TicketSeverityDonut;
