import { useMemo } from 'react';
import { DollarSign, BarChart3, CheckCircle2, AlertOctagon, MessageSquare, TrendingUp } from 'lucide-react';
import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    BarChart,
    Bar,
    LineChart,
    Line
} from 'recharts';
import { KPICardProps } from '@/components/common/widgets/KPICard';

/**
 * Custom Hook: usePortfolioKPIs
 * Provides KPI data and charts for Portfolio stage (Stage 0)
 *
 * This hook separates LOGIC from PRESENTATION
 * - The visual design is in KPICard component
 * - The data/charts are here
 */

export function usePortfolioKPIs(): KPICardProps[] {
    // Mock data - replace with API calls later
    const revenueData = useMemo(() => [
        { month: 'Jan', value: 420 }, { month: 'Feb', value: 450 }, { month: 'Mar', value: 430 },
        { month: 'Apr', value: 480 }, { month: 'May', value: 510 }, { month: 'Jun', value: 530 },
        { month: 'Jul', value: 550 }, { month: 'Aug', value: 540 }, { month: 'Sep', value: 580 },
        { month: 'Oct', value: 600 }, { month: 'Nov', value: 620 }, { month: 'Dec', value: 650 },
    ], []);

    const churnData = useMemo(() => [
        { month: 'Jan', rate: 2.1 }, { month: 'Feb', rate: 2.3 }, { month: 'Mar', rate: 2.0 },
        { month: 'Apr', rate: 2.5 }, { month: 'May', rate: 2.2 }, { month: 'Jun', rate: 2.1 },
        { month: 'Jul', rate: 1.9 }, { month: 'Aug', rate: 1.8 }, { month: 'Sep', rate: 1.7 },
        { month: 'Oct', rate: 1.6 }, { month: 'Nov', rate: 1.5 }, { month: 'Dec', rate: 1.4 },
    ], []);

    const ticketData = useMemo(() => [
        { month: 'W1', open: 120, closed: 110 }, { month: 'W2', open: 130, closed: 125 },
        { month: 'W3', open: 115, closed: 115 }, { month: 'W4', open: 140, closed: 138 },
    ], []);

    const avgRevenueData = useMemo(() => [
        { quarter: 'Q1', value: 12500 }, { quarter: 'Q2', value: 12800 },
        { quarter: 'Q3', value: 13200 }, { quarter: 'Q4', value: 13500 },
    ], []);

    const totalTicketsData = useMemo(() => [
        { month: 'Jan', value: 120 }, { month: 'Feb', value: 135 }, { month: 'Mar', value: 125 },
        { month: 'Apr', value: 140 }, { month: 'May', value: 155 }, { month: 'Jun', value: 150 },
        { month: 'Jul', value: 160 }, { month: 'Aug', value: 175 }, { month: 'Sep', value: 170 },
        { month: 'Oct', value: 185 }, { month: 'Nov', value: 190 }, { month: 'Dec', value: 200 },
    ], []);

    const growthData = useMemo(() => [
        { month: 'Jan', rate: 5.2 }, { month: 'Feb', rate: 5.8 }, { month: 'Mar', rate: 6.1 },
        { month: 'Apr', rate: 6.5 }, { month: 'May', rate: 7.2 }, { month: 'Jun', rate: 7.8 },
        { month: 'Jul', rate: 8.1 }, { month: 'Aug', rate: 8.5 }, { month: 'Sep', rate: 9.0 },
        { month: 'Oct', rate: 9.2 }, { month: 'Nov', rate: 9.5 }, { month: 'Dec', rate: 9.8 },
    ], []);

    // Return KPI configurations
    return useMemo(() => [
        {
            id: 'portfolio-revenue',
            label: 'Total Revenue',
            value: '$15.2M',
            trend: '+12.5%',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <YAxis hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'portfolio-avg-revenue',
            label: 'Average Revenue',
            value: '$13.5k',
            trend: '+4.2%',
            trendUp: true,
            icon: BarChart3,
            color: 'indigo' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={avgRevenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="quarter" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                        <Tooltip
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'portfolio-ticket-resolution',
            label: 'Ticket Resolution',
            value: '94.2%',
            trend: '+1.5%',
            trendUp: true,
            icon: CheckCircle2,
            color: 'blue' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ticketData}>
                        <defs>
                            <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="step" dataKey="closed" stroke="#3b82f6" strokeWidth={3} fill="url(#colorTickets)" />
                        <Area type="step" dataKey="open" stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" fill="none" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'portfolio-churn-rate',
            label: 'Overall Churn Rate',
            value: '1.4%',
            trend: '-0.8%',
            trendUp: true,
            icon: AlertOctagon,
            color: 'rose' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={churnData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Line type="monotone" dataKey="rate" stroke="#e11d48" strokeWidth={3} dot={{ r: 3, fill: '#e11d48' }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'portfolio-support-tickets',
            label: 'Total Support Tickets',
            value: '2,150',
            trend: '+8.4%',
            trendUp: false,
            icon: MessageSquare,
            color: 'amber' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={totalTicketsData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="value" fill="#d97706" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'portfolio-mom-growth',
            label: 'MoM Growth',
            value: '9.8%',
            trend: '+1.2%',
            trendUp: true,
            icon: TrendingUp,
            color: 'violet' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growthData}>
                        <defs>
                            <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="rate" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorGrowth)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        }
    ], [revenueData, churnData, ticketData, avgRevenueData, totalTicketsData, growthData]);
}
