import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useRiskPredictions } from '@/hooks/useRiskPredictions';
import { exportTableData } from '@/services/api/backendApi';

interface TopCustomersTableProps {
    itemProductName?: string | null | undefined;
    onCustomerSelect?: (customerId: string) => void;
}

const TopCustomersTable: React.FC<TopCustomersTableProps> = ({ itemProductName, onCustomerSelect }) => {
    const { data, total, isLoading } = useRiskPredictions({ itemProductName, limit: 50 });
    const [isExporting, setIsExporting] = useState(false);

    // Handle CSV export
    const handleExport = async () => {
        if (!data || data.length === 0) return;

        setIsExporting(true);
        try {
            // Transform data to CSV format
            const exportData = data.map(customer => ({
                'Customer ID': customer.customerId,
                'Customer Name': customer.customerName,
                'Churn Probability': `${(customer.churnProbability * 100).toFixed(1)}%`,
                'Risk Category': customer.riskCategory,
                'Country': customer.country,
            }));

            // Generate filename with timestamp
            const timestamp = new Date().toISOString().split('T')[0];
            const fileName = `top_risk_customers_${itemProductName || 'all'}_${timestamp}.csv`;

            // Call export API
            const blob = await exportTableData(exportData, fileName);

            // Create download link and trigger download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            console.log('[TopCustomersTable] ✅ CSV exported successfully:', fileName);
        } catch (error) {
            console.error('[TopCustomersTable] ❌ Export failed:', error);
            alert('Failed to export data. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center text-slate-400 text-sm">
                Loading customer risk data...
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex h-full items-center justify-center text-slate-400 text-sm">
                No customer risk data available
            </div>
        );
    }

    return (
        <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="sticky top-0 bg-white z-10 p-3 border-b border-slate-200 flex items-center justify-between">
                <p className="text-xs text-slate-500 font-medium">
                    Showing {data.length} of {total} customers at risk
                </p>
                <button
                    onClick={handleExport}
                    disabled={isExporting || data.length === 0}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Export to CSV"
                >
                    <Download size={14} />
                    {isExporting ? 'Exporting...' : 'Export CSV'}
                </button>
            </div>
            <table className="w-full text-sm">
                <thead className="sticky top-12 bg-slate-50 border-b border-slate-200 z-10">
                    <tr>
                        <th className="text-left p-3 font-bold text-slate-700">Customer ID</th>
                        <th className="text-left p-3 font-bold text-slate-700">Customer Name</th>
                        <th className="text-center p-3 font-bold text-slate-700">Churn Probability</th>
                        <th className="text-center p-3 font-bold text-slate-700">Risk Category</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((customer, index) => (
                        <tr
                            key={`${customer.customerId}-${index}`}
                            onClick={() => onCustomerSelect?.(customer.customerId)}
                            className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors group"
                        >
                            <td className="p-3 font-mono text-xs text-slate-600">{customer.customerId}</td>
                            <td className="p-3 font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                                {customer.customerName}
                            </td>
                            <td className="p-3 text-center">
                                <span className="font-bold text-slate-900">
                                    {(customer.churnProbability * 100).toFixed(1)}%
                                </span>
                            </td>
                            <td className="p-3 text-center">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                    customer.riskCategory === 'Low Risk' ? 'bg-emerald-100 text-emerald-700' :
                                    customer.riskCategory === 'Medium Risk' ? 'bg-amber-100 text-amber-700' :
                                    'bg-rose-100 text-rose-700'
                                }`}>
                                    {customer.riskCategory}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TopCustomersTable;
