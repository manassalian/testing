import React from 'react';
import { useCustomerTicketHistory } from '@/hooks';

const statusColors: Record<string, string> = {
    Resolved: 'bg-emerald-100 text-emerald-700',
    Closed: 'bg-slate-100 text-slate-700',
    Open: 'bg-amber-100 text-amber-700',
};

interface CustomerTicketHistoryProps {
    customerId?: string;
}

const CustomerTicketHistory: React.FC<CustomerTicketHistoryProps> = ({ customerId }) => {
    const { tickets } = useCustomerTicketHistory(customerId);

    return (
        <div className="w-full h-full overflow-auto">
            <table className="w-full text-sm">
                <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="text-left p-2 font-bold text-slate-700 text-xs">Ticket</th>
                        <th className="text-left p-2 font-bold text-slate-700 text-xs">Date</th>
                        <th className="text-left p-2 font-bold text-slate-700 text-xs">Type</th>
                        <th className="text-center p-2 font-bold text-slate-700 text-xs">Status</th>
                        <th className="text-right p-2 font-bold text-slate-700 text-xs">Days</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.map(t => (
                        <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td className="p-2 font-semibold text-slate-800 text-xs">{t.id}</td>
                            <td className="p-2 text-slate-600 text-xs">{t.date}</td>
                            <td className="p-2 text-slate-600 text-xs">{t.type}</td>
                            <td className="p-2 text-center"><span className={`px-2 py-1 rounded text-xs font-bold ${statusColors[t.status] ?? 'bg-slate-100 text-slate-600'}`}>{t.status}</span></td>
                            <td className="p-2 text-right text-slate-600 text-xs">{t.days}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default CustomerTicketHistory;
