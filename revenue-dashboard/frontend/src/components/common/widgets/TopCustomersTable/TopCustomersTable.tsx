import React from 'react';
import { useTopCustomers } from '@/hooks';

import { CustomerData } from '@/hooks/useTopCustomers';

interface TopCustomersTableProps {
    onCustomerClick?: (customer: CustomerData) => void;
    buId?: string | null | undefined;
    productId?: string | null | undefined;
    subProductId?: string | null | undefined;
    itemId?: string | null | undefined;
}

const TopCustomersTable: React.FC<TopCustomersTableProps> = (props) => {
    const { data } = useTopCustomers(props);

    if (!data || data.length === 0) {
        return (
            <div className="flex h-full items-center justify-center text-slate-400 text-sm">
                No customer data available
            </div>
        );
    }

    return (
        <div className="w-full h-full overflow-auto custom-scrollbar">
            <table className="w-full text-sm">
                <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 z-10">
                    <tr>
                        <th className="text-left p-3 font-bold text-slate-700">Customer</th>
                        <th className="text-right p-3 font-bold text-slate-700">Revenue</th>
                        <th className="text-center p-3 font-bold text-slate-700">Risk</th>
                        <th className="text-right p-3 font-bold text-slate-700">Tickets</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(c => (
                        <tr
                            key={c.id}
                            onClick={() => props.onCustomerClick?.(c)}
                            className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors group"
                        >
                            <td className="p-3 font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{c.name}</td>
                            <td className="p-3 text-right font-bold text-emerald-600">${c.revenue}K</td>
                            <td className="p-3 text-center">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${c.risk === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                                    c.risk === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                        'bg-rose-100 text-rose-700'
                                    }`}>
                                    {c.risk}
                                </span>
                            </td>
                            <td className="p-3 text-right text-slate-600">{c.tickets}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TopCustomersTable;
