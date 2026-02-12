import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useProductPortfolio } from '@/hooks';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

interface ProductPortfolioProps {
    customerId?: string;
}

const ProductPortfolioDonut: React.FC<ProductPortfolioProps> = ({ customerId }) => {
    const { data } = useProductPortfolio({ customerId });

    return (
        <div className="flex flex-col h-full justify-center items-center">
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} stroke="#fff" strokeWidth={2}>
                        {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
                {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="text-xs font-semibold text-slate-700">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ProductPortfolioDonut;
