import React from 'react';
import { useSimilarCustomers } from '@/hooks';

interface SimilarCustomersTableProps {
    customerId?: string;
}

const SimilarCustomersTable: React.FC<SimilarCustomersTableProps> = ({ customerId }) => {
    const { data } = useSimilarCustomers(customerId);

    return (
        <div className="w-full h-full overflow-auto">
            <table className="w-full text-sm">
                <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="text-left p-2 font-bold text-slate-700 text-xs">Customer</th>
                        <th className="text-center p-2 font-bold text-slate-700 text-xs">Match %</th>
                        <th className="text-right p-2 font-bold text-slate-700 text-xs">Revenue</th>
                        <th className="text-center p-2 font-bold text-slate-700 text-xs">Risk</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((c, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td className="p-2 font-semibold text-slate-800 text-xs">{c.name}</td>
                            <td className="p-2 text-center font-bold text-indigo-600 text-xs">{c.similarity}%</td>
                            <td className="p-2 text-right font-bold text-emerald-600 text-xs">{c.revenue}</td>
                            <td className="p-2 text-center"><span className={`px-2 py-1 rounded text-xs font-bold ${c.risk === 'Low' ? 'bg-emerald-100 text-emerald-700' : c.risk === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>{c.risk}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default SimilarCustomersTable;
