import React, { lazy, Suspense } from 'react';
import { X } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';

// Lazy load charts
const CustomerRevenueTimeline = lazy(() => import('@/components/common/charts/CustomerRevenueTimeline'));
const ProductPortfolioDonut = lazy(() => import('@/components/common/charts/ProductPortfolioDonut'));
const CustomerTicketHistory = lazy(() => import('@/components/common/charts/CustomerTicketHistory'));
const RevenueStabilityBands = lazy(() => import('@/components/common/charts/RevenueStabilityBands'));
const SupportEngagementBar = lazy(() => import('@/components/common/charts/SupportEngagementBar'));
const CustomerActivityMap = lazy(() => import('@/components/common/charts/CustomerActivityMap'));
const ActionImpactBar = lazy(() => import('@/components/common/charts/ActionImpactBar'));
const CustomerJourneySankey = lazy(() => import('@/components/common/charts/CustomerJourneySankey'));

const ChartLoader = () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50/50 rounded-xl">
        <div className="flex gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </div>
);

import { CustomerData } from '@/hooks/useTopCustomers';

interface Stage5CustomerProps {
    customer: CustomerData;
    onClose: () => void;
}

export const Stage5Customer: React.FC<Stage5CustomerProps> = ({ customer, onClose }) => {
    if (!customer) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl shadow-2xl w-[95vw] h-[95vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center px-8 py-6 border-b border-slate-200 bg-slate-50">
                    <div>
                        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">
                            {customer.name || 'Customer Details'}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Customer ID: {customer.id || 'N/A'}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                        <X size={24} className="text-slate-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-[2000px] mx-auto">
                        <BentoGrid>
                            {/* Row 1: Revenue Timeline (6x2) + Ticket History (6x2) */}
                            <BentoGridItem size="6x2" title="Revenue Timeline" showHeader>
                                <Suspense fallback={<ChartLoader />}><CustomerRevenueTimeline customerId={customer.id} /></Suspense>
                            </BentoGridItem>
                            <BentoGridItem size="6x2" title="Ticket History" showHeader>
                                <Suspense fallback={<ChartLoader />}><CustomerTicketHistory customerId={customer.id} /></Suspense>
                            </BentoGridItem>

                            {/* Row 2: Product Portfolio (4x3) + Geographic Activity (4x3) + Support Engagement (4x3) */}
                            <BentoGridItem size="4x3" title="Product Portfolio" showHeader>
                                <Suspense fallback={<ChartLoader />}><ProductPortfolioDonut customerId={customer.id} /></Suspense>
                            </BentoGridItem>
                            <BentoGridItem size="4x3" title="Geographic Activity" showHeader>
                                <Suspense fallback={<ChartLoader />}><CustomerActivityMap /></Suspense>
                            </BentoGridItem>
                            <BentoGridItem size="4x3" title="Support Engagement" showHeader>
                                <Suspense fallback={<ChartLoader />}><SupportEngagementBar /></Suspense>
                            </BentoGridItem>

                            {/* Row 3: Revenue Stability (4x2) + Prediction Action Impact (4x2) + Journey Map (4x2) */}
                            <BentoGridItem size="4x2" title="Revenue Stability" showHeader>
                                <Suspense fallback={<ChartLoader />}><RevenueStabilityBands customerId={customer.id} /></Suspense>
                            </BentoGridItem>
                            <BentoGridItem size="4x2" title="Predicted Action Impact" showHeader>
                                <Suspense fallback={<ChartLoader />}><ActionImpactBar /></Suspense>
                            </BentoGridItem>
                            <BentoGridItem size="4x2" title="Customer Journey Map" showHeader>
                                <Suspense fallback={<ChartLoader />}><CustomerJourneySankey /></Suspense>
                            </BentoGridItem>
                        </BentoGrid>
                    </div>
                </div>
            </div>
        </div>
    );
};
