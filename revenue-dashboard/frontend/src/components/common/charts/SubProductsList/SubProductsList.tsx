import React from 'react';
import { ChevronRight, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn } from '@/utils/classnames';

/**
 * SubProductsList - Interactive list of subproducts with drill-down capability
 * Shows key metrics for each subproduct with click-through navigation
 */

interface SubProduct {
    id: string;
    name: string;
    revenue: string;
    customers: number;
    churnRate: number;
    churnTrend: 'up' | 'down' | 'stable';
    riskLevel: 'low' | 'medium' | 'high';
}

interface SubProductsListProps {
    onSubProductClick?: (subProductId: string) => void;
}

const SubProductsList: React.FC<SubProductsListProps> = ({ onSubProductClick }) => {
    // TODO: Replace with actual API call
    const subProducts: SubProduct[] = [
        {
            id: 'sp-1',
            name: 'Enterprise Suite Pro',
            revenue: '$842K',
            customers: 156,
            churnRate: 4.2,
            churnTrend: 'down',
            riskLevel: 'low',
        },
        {
            id: 'sp-2',
            name: 'Business Analytics Plus',
            revenue: '$624K',
            customers: 203,
            churnRate: 7.8,
            churnTrend: 'up',
            riskLevel: 'medium',
        },
        {
            id: 'sp-3',
            name: 'Standard Edition',
            revenue: '$518K',
            customers: 421,
            churnRate: 5.1,
            churnTrend: 'stable',
            riskLevel: 'low',
        },
        {
            id: 'sp-4',
            name: 'Starter Pack',
            revenue: '$416K',
            customers: 584,
            churnRate: 12.4,
            churnTrend: 'up',
            riskLevel: 'high',
        },
    ];

    const getRiskBadgeClasses = (risk: string) => {
        switch (risk) {
            case 'high':
                return 'bg-rose-100 text-rose-700 border-rose-300';
            case 'medium':
                return 'bg-amber-100 text-amber-700 border-amber-300';
            case 'low':
                return 'bg-emerald-100 text-emerald-700 border-emerald-300';
            default:
                return 'bg-slate-100 text-slate-700 border-slate-300';
        }
    };

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-4 py-3 border-b-2 border-slate-200 bg-slate-50">
                <div className="grid grid-cols-12 gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    <div className="col-span-4">SubProduct</div>
                    <div className="col-span-2 text-right">Revenue</div>
                    <div className="col-span-2 text-center">Customers</div>
                    <div className="col-span-2 text-center">Churn</div>
                    <div className="col-span-2 text-center">Risk</div>
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
                {subProducts.map((subProduct) => (
                    <button
                        key={subProduct.id}
                        onClick={() => onSubProductClick?.(subProduct.id)}
                        className="w-full px-4 py-3.5 border-b border-slate-100 hover:bg-blue-50/50 transition-all duration-200 group"
                    >
                        <div className="grid grid-cols-12 gap-2 items-center">
                            {/* Name */}
                            <div className="col-span-4 flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-800 text-left truncate group-hover:text-blue-700 transition-colors">
                                    {subProduct.name}
                                </span>
                                <ChevronRight
                                    size={14}
                                    className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0"
                                />
                            </div>

                            {/* Revenue */}
                            <div className="col-span-2 text-right">
                                <span className="text-sm font-bold text-slate-800">{subProduct.revenue}</span>
                            </div>

                            {/* Customers */}
                            <div className="col-span-2 text-center">
                                <span className="text-sm font-semibold text-slate-600">{subProduct.customers}</span>
                            </div>

                            {/* Churn */}
                            <div className="col-span-2 flex items-center justify-center gap-1">
                                <span className="text-sm font-bold text-slate-800">{subProduct.churnRate}%</span>
                                {subProduct.churnTrend === 'up' && (
                                    <TrendingUp size={14} className="text-rose-500" />
                                )}
                                {subProduct.churnTrend === 'down' && (
                                    <TrendingDown size={14} className="text-emerald-500" />
                                )}
                            </div>

                            {/* Risk */}
                            <div className="col-span-2 flex justify-center">
                                <span
                                    className={cn(
                                        'px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border',
                                        getRiskBadgeClasses(subProduct.riskLevel)
                                    )}
                                >
                                    {subProduct.riskLevel}
                                </span>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Data Pending Badge */}
            <div className="px-4 py-2 border-t border-slate-200 bg-amber-50/50">
                <div className="flex items-center gap-2 text-xs text-amber-700">
                    <AlertCircle size={14} />
                    <span className="font-semibold">Data Pending Integration</span>
                </div>
            </div>
        </div>
    );
};

export default SubProductsList;
