import React from 'react';
import { ChevronRight, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn } from '@/utils/classnames';

/**
 * ProductsList - Interactive list of products with drill-down capability
 * Shows key metrics for each product with click-through navigation
 * PRD Section 5.2 - BU Dashboard Chart #1
 */

interface Product {
    id: string;
    name: string;
    revenue: string;
    customers: number;
    churnRate: number;
    churnTrend: 'up' | 'down' | 'stable';
    riskLevel: 'low' | 'medium' | 'high';
}

interface ProductsListProps {
    onProductClick?: (productId: string) => void;
}

const ProductsList: React.FC<ProductsListProps> = ({ onProductClick }) => {
    // TODO: Replace with actual API call
    const products: Product[] = [
        {
            id: 'prod-1',
            name: 'Cloud Infrastructure Suite',
            revenue: '$2.4M',
            customers: 342,
            churnRate: 3.8,
            churnTrend: 'down',
            riskLevel: 'low',
        },
        {
            id: 'prod-2',
            name: 'Data Analytics Platform',
            revenue: '$1.9M',
            customers: 267,
            churnRate: 5.2,
            churnTrend: 'stable',
            riskLevel: 'low',
        },
        {
            id: 'prod-3',
            name: 'Security & Compliance Tools',
            revenue: '$1.6M',
            customers: 189,
            churnRate: 7.5,
            churnTrend: 'up',
            riskLevel: 'medium',
        },
        {
            id: 'prod-4',
            name: 'API Management Gateway',
            revenue: '$1.2M',
            customers: 156,
            churnRate: 4.1,
            churnTrend: 'down',
            riskLevel: 'low',
        },
        {
            id: 'prod-5',
            name: 'DevOps Automation Suite',
            revenue: '$1.1M',
            customers: 134,
            churnRate: 11.2,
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
                    <div className="col-span-4">Product</div>
                    <div className="col-span-2 text-right">Revenue</div>
                    <div className="col-span-2 text-center">Customers</div>
                    <div className="col-span-2 text-center">Churn</div>
                    <div className="col-span-2 text-center">Risk</div>
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
                {products.map((product) => (
                    <button
                        key={product.id}
                        onClick={() => onProductClick?.(product.id)}
                        className="w-full px-4 py-3.5 border-b border-slate-100 hover:bg-blue-50/50 transition-all duration-200 group"
                    >
                        <div className="grid grid-cols-12 gap-2 items-center">
                            {/* Name */}
                            <div className="col-span-4 flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-800 text-left truncate group-hover:text-blue-700 transition-colors">
                                    {product.name}
                                </span>
                                <ChevronRight
                                    size={14}
                                    className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0"
                                />
                            </div>

                            {/* Revenue */}
                            <div className="col-span-2 text-right">
                                <span className="text-sm font-bold text-slate-800">{product.revenue}</span>
                            </div>

                            {/* Customers */}
                            <div className="col-span-2 text-center">
                                <span className="text-sm font-semibold text-slate-600">{product.customers}</span>
                            </div>

                            {/* Churn */}
                            <div className="col-span-2 flex items-center justify-center gap-1">
                                <span className="text-sm font-bold text-slate-800">{product.churnRate}%</span>
                                {product.churnTrend === 'up' && (
                                    <TrendingUp size={14} className="text-rose-500" />
                                )}
                                {product.churnTrend === 'down' && (
                                    <TrendingDown size={14} className="text-emerald-500" />
                                )}
                            </div>

                            {/* Risk */}
                            <div className="col-span-2 flex justify-center">
                                <span
                                    className={cn(
                                        'px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border',
                                        getRiskBadgeClasses(product.riskLevel)
                                    )}
                                >
                                    {product.riskLevel}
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

export default ProductsList;
