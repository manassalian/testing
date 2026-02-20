import React, { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { useBUsInDivision } from '@/hooks/hierarchy/useBUsInDivision';
import { formatRevenue } from '@/utils/formatters';
import { ChartLoader } from '@/components/common/loaders';

interface BUsListProps {
    divisionName: string | null;
    onBUSelect: (buId: string) => void;
}

const BUsList: React.FC<BUsListProps> = ({ divisionName, onBUSelect }) => {
    const { data: busInDivision } = useBUsInDivision(divisionName);

    const [sortBy, setSortBy] = React.useState<'revenue' | 'customers' | 'products'>('revenue');
    const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('desc');

    const sortedBUs = useMemo(() => {
        const sorted = [...busInDivision];
        sorted.sort((a, b) => {
            let aVal = 0, bVal = 0;
            if (sortBy === 'revenue') {
                aVal = a.revenue;
                bVal = b.revenue;
            } else if (sortBy === 'customers') {
                aVal = a.customers;
                bVal = b.customers;
            } else {
                aVal = a.products;
                bVal = b.products;
            }
            return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
        });
        return sorted;
    }, [busInDivision, sortBy, sortOrder]);

    if (!divisionName) {
        return <div className="text-center py-8 text-slate-500">Select a division to view business units</div>;
    }

    if (busInDivision.length === 0) {
        return (
            <div className="flex items-center justify-center h-full py-12">
                <ChartLoader />
            </div>
        );
    }

    return (
        <div className="w-full h-full overflow-auto">
            <table className="w-full text-sm">
                <thead className="bg-slate-100 sticky top-0">
                    <tr>
                        <th className="px-4 py-3 text-left font-bold text-slate-700">Business Unit</th>
                        <th
                            className="px-4 py-3 text-right font-bold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
                            onClick={() => {
                                setSortBy('revenue');
                                setSortOrder(sortBy === 'revenue' && sortOrder === 'desc' ? 'asc' : 'desc');
                            }}
                        >
                            Revenue {sortBy === 'revenue' && (sortOrder === 'desc' ? '↓' : '↑')}
                        </th>
                        <th
                            className="px-4 py-3 text-right font-bold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
                            onClick={() => {
                                setSortBy('customers');
                                setSortOrder(sortBy === 'customers' && sortOrder === 'desc' ? 'asc' : 'desc');
                            }}
                        >
                            Customers {sortBy === 'customers' && (sortOrder === 'desc' ? '↓' : '↑')}
                        </th>
                        <th
                            className="px-4 py-3 text-right font-bold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
                            onClick={() => {
                                setSortBy('products');
                                setSortOrder(sortBy === 'products' && sortOrder === 'desc' ? 'asc' : 'desc');
                            }}
                        >
                            Products {sortBy === 'products' && (sortOrder === 'desc' ? '↓' : '↑')}
                        </th>
                        <th className="px-4 py-3 text-right font-bold text-slate-700 w-8"></th>
                    </tr>
                </thead>
                <tbody>
                    {sortedBUs.map((bu, idx) => (
                        <tr
                            key={bu.id}
                            onClick={() => onBUSelect(bu.id)}
                            className={`border-b border-slate-100 cursor-pointer transition-colors ${
                                idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                            } hover:bg-brand-50`}
                        >
                            <td className="px-4 py-3 font-medium text-slate-900">{bu.name}</td>
                            <td className="px-4 py-3 text-right text-slate-700">{formatRevenue(bu.revenue)}</td>
                            <td className="px-4 py-3 text-right text-slate-700">{bu.customers.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right text-slate-700">{bu.products}</td>
                            <td className="px-4 py-3 text-right">
                                <ChevronRight size={16} className="text-slate-400" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BUsList;
