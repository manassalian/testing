import React, { useState } from 'react';
import { Download, Loader2, Check } from 'lucide-react';
import { useRiskPredictions } from '@/hooks/useRiskPredictions';
import { exportTableData } from '@/services/api/backendApi';
import { ChartLoader } from '@/components/common/loaders';
import { cn } from '@/utils/classnames';

interface TopCustomersTableProps {
    itemProductName?: string | null | undefined;
    onCustomerSelect?: (customerId: string) => void;
}

const TopCustomersTable: React.FC<TopCustomersTableProps> = ({ itemProductName, onCustomerSelect }) => {
    const { data, total, isLoading } = useRiskPredictions({ itemProductName, limit: 50 });
    const [isExporting, setIsExporting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Handle CSV export
    const handleExport = async () => {
        if (!data || data.length === 0) return;

        setIsExporting(true);
        setShowSuccess(false);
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

            // Show success state
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
            console.error('[TopCustomersTable] ❌ Export failed:', error);
            alert('Failed to export data. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    if (isLoading) {
        return <ChartLoader />;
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
                    className={cn(
                        "group relative flex items-center gap-2 px-3.5 py-2 text-[11px] font-black rounded-xl transition-all duration-300",
                        "border shadow-sm active:scale-95",
                        showSuccess
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-emerald-100"
                            : isExporting
                                ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                                : "bg-brand-200 border-brand-300 text-brand-900 hover:bg-brand-600 hover:text-white hover:border-brand-600 hover:shadow-brand-100 disabled:opacity-50"
                    )}
                    title="Export to CSV"
                >
                    {isExporting ? (
                        <Loader2 className="animate-spin" size={14} />
                    ) : showSuccess ? (
                        <Check className="animate-in zoom-in duration-300" size={14} />
                    ) : (
                        <Download className="group-hover:translate-y-0.5 transition-transform" size={14} />
                    )}
                    <span className="relative uppercase tracking-wider">
                        {isExporting ? 'Exporting...' : showSuccess ? 'Done!' : 'Export CSV'}
                    </span>

                    {!isExporting && !showSuccess && (
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
                    )}
                </button>
            </div>
            <table className="w-full text-[14px]">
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
                            <td className="p-3 font-mono text-sm text-slate-600">{customer.customerId}</td>
                            <td className="p-3 font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                                {customer.customerName}
                            </td>
                            <td className="p-3 text-center">
                                <span className="font-bold text-slate-900">
                                    {(customer.churnProbability * 100).toFixed(1)}%
                                </span>
                            </td>
                            <td className="p-3 text-center">
                                <span className={`px-2 py-1 rounded text-sm font-bold ${customer.riskCategory === 'Low Risk' ? 'bg-emerald-100 text-emerald-700' :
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
