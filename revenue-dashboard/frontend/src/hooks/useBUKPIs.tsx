import { useMemo } from 'react';
import { DollarSign, Calculator, TrendingUp, Users, Ticket, CheckCircle } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { KPICardProps } from '@/components/common/widgets/KPICard';

/**
 * Custom Hook: useBUKPIs
 * Provides KPI data for Business Unit stage (Stage 1)
 *
 * Updated with 6 core KPIs:
 * 1. Total Revenue
 * 2. Average Revenue
 * 3. Overall Churn Rate
 * 4. Ticket Resolution
 * 5. Total Support Tickets
 * 6. MoM Growth
 */

interface UseBUKPIsParams {
    buId?: string;
}

export function useBUKPIs({ buId }: UseBUKPIsParams = {}): KPICardProps[] {
    // Fetch BU-specific data
    // In real app: const { data } = useQuery(['bu-kpis', buId], () => fetchBUKPIs(buId))

    // 1. Total Revenue - Monthly trend
    const totalRevenueData = useMemo(() => [
        { month: 'Jan', value: 3.2 }, { month: 'Feb', value: 3.4 }, { month: 'Mar', value: 3.3 },
        { month: 'Apr', value: 3.6 }, { month: 'May', value: 3.8 }, { month: 'Jun', value: 3.7 },
        { month: 'Jul', value: 4.0 }, { month: 'Aug', value: 4.1 }, { month: 'Sep', value: 3.9 },
        { month: 'Oct', value: 4.2 }, { month: 'Nov', value: 4.1 }, { month: 'Dec', value: 4.3 },
    ], []);

    // 2. Average Revenue - Quarterly comparison
    const avgRevenueData = useMemo(() => [
        { quarter: 'Q1', value: 142 }, { quarter: 'Q2', value: 158 },
        { quarter: 'Q3', value: 165 }, { quarter: 'Q4', value: 178 },
    ], []);

    // 3. Churn Rate - Distribution
    const churnData = useMemo(() => [
        { name: 'Healthy', value: 6845, color: '#10b981' },
        { name: 'At Risk', value: 242, color: '#f59e0b' },
        { name: 'Churned', value: 120, color: '#ef4444' },
    ], []);

    // 4. Ticket Resolution - Over time
    const ticketResolutionData = useMemo(() => [
        { week: 'W1', resolved: 85 }, { week: 'W2', resolved: 88 },
        { week: 'W3', resolved: 82 }, { week: 'W4', resolved: 91 },
        { week: 'W5', resolved: 89 }, { week: 'W6', resolved: 93 },
    ], []);

    // 5. Support Tickets - Open vs Resolved
    const supportTicketsData = useMemo(() => [
        { month: 'Jan', open: 145, resolved: 128 }, { month: 'Feb', open: 132, resolved: 140 },
        { month: 'Mar', open: 158, resolved: 149 }, { month: 'Apr', open: 142, resolved: 155 },
        { month: 'May', open: 137, resolved: 148 }, { month: 'Jun', open: 128, resolved: 142 },
    ], []);

    // 6. MoM Growth - Month over month
    const momGrowthData = useMemo(() => [
        { month: 'Jan', growth: 8.2 }, { month: 'Feb', growth: 6.3 },
        { month: 'Mar', growth: 9.1 }, { month: 'Apr', growth: 12.5 },
        { month: 'May', growth: 10.8 }, { month: 'Jun', growth: 15.2 },
    ], []);

    return useMemo(() => [
        {
            id: 'bu-total-revenue',
            label: 'Total Revenue',
            value: '$4.3M',
            trend: '+12.3%',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={totalRevenueData}>
                        <defs>
                            <linearGradient id="buTotalRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fill="url(#buTotalRevenue)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'bu-avg-revenue',
            label: 'Average Revenue',
            value: '$178K',
            trend: '+8.5%',
            trendUp: true,
            icon: Calculator,
            color: 'blue' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={avgRevenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                        <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'bu-churn-rate',
            label: 'Overall Churn Rate',
            value: '3.5%',
            trend: '-0.8%',
            trendUp: false,
            icon: Users,
            color: 'rose' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={churnData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {churnData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'bu-ticket-resolution',
            label: 'Ticket Resolution',
            value: '93%',
            trend: '+4.2%',
            trendUp: true,
            icon: CheckCircle,
            color: 'indigo' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={ticketResolutionData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                        <Line type="monotone" dataKey="resolved" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} />
                    </LineChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'bu-support-tickets',
            label: 'Total Support Tickets',
            value: '1,284',
            trend: '-5.3%',
            trendUp: false,
            icon: Ticket,
            color: 'amber' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={supportTicketsData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                        <Bar dataKey="open" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 'bu-mom-growth',
            label: 'MoM Growth',
            value: '15.2%',
            trend: '+2.8%',
            trendUp: true,
            icon: TrendingUp,
            color: 'violet' as const,
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={momGrowthData}>
                        <defs>
                            <linearGradient id="buMomGrowth" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                            }}
                        />
                        <Area type="monotone" dataKey="growth" stroke="#8b5cf6" strokeWidth={3} fill="url(#buMomGrowth)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        }
    ], [totalRevenueData, avgRevenueData, churnData, ticketResolutionData, supportTicketsData, momGrowthData]);
}
