// import React from 'react';
// import {
//     LineChart,
//     Line,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Tooltip,
//     ResponsiveContainer,
//     Legend,
//     ComposedChart
// } from 'recharts';
// import { useBacklogTrend } from '@/hooks/support/useBacklogTrend';
// import { ChartLoader } from '@/components/common';

// /**
//  * BacklogTrend - Line chart showing support ticket backlog trend
//  *
//  * Displays three metrics:
//  * - Opened tickets per month (blue line)
//  * - Resolved tickets per month (green line)
//  * - Cumulative backlog trend (red line, secondary axis)
//  *
//  * Data Source: Two API calls to support_case/metric-report
//  * Supports all levels: overall, division, bu, product, sub_product, product_item
//  */

// interface BacklogTrendProps {
//     divisionName?: string | null;
//     buId?: string | null;
//     productName?: string | null;
//     subProductName?: string | null;
//     itemProductName?: string | null;
//     height?: number | string;
// }

// const CustomTooltip = ({ active, payload, label }: any) => {
//     if (!active || !payload || !payload.length) return null;

//     return (
//         <div className="bg-white/98 backdrop-blur-lg border border-slate-200 rounded-lg shadow-lg p-3">
//             <p className="text-sm font-bold text-slate-900 mb-2">{label}</p>
//             {payload.map((entry: any, idx: number) => (
//                 <div key={idx} className="text-xs text-slate-600 flex items-center gap-2">
//                     <div
//                         className="w-2 h-2 rounded-full"
//                         style={{ backgroundColor: entry.color }}
//                     />
//                     <span>
//                         {entry.name}: <span className="font-bold" style={{ color: entry.color }}>
//                             {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
//                         </span>
//                     </span>
//                 </div>
//             ))}
//         </div>
//     );
// };

// const BacklogTrend: React.FC<BacklogTrendProps> = ({
//     divisionName,
//     buId,
//     productName,
//     subProductName,
//     itemProductName,
//     height = 300
// }) => {
//     const { data, isLoading, error, currentBacklog } = useBacklogTrend({
//         divisionName,
//         buId,
//         productName,
//         subProductName,
//         itemProductName
//     });

//     if (isLoading) {
//         return <ChartLoader />;
//     }

//     if (error) {
//         return (
//             <div className="w-full h-full flex items-center justify-center text-rose-500">
//                 <p className="text-sm font-semibold">Error loading backlog data</p>
//             </div>
//         );
//     }

//     if (!data || data.length === 0) {
//         return (
//             <div className="w-full h-full flex items-center justify-center text-slate-400">
//                 <p className="text-sm font-semibold">No backlog data available</p>
//             </div>
//         );
//     }

//     return (
//         <div className="w-full h-full flex flex-col">
//             {/* Current Backlog Summary */}
//             <div className="px-4 pt-2 pb-1">
//                 <div className="text-xs text-slate-600">
//                     Current Backlog: <span className="font-bold text-slate-900">{currentBacklog.toLocaleString()} tickets</span>
//                 </div>
//             </div>

//             {/* Chart */}
//             <div className="flex-1">
//                 <ResponsiveContainer width="100%" height="100%">
//                     <ComposedChart
//                         data={data}
//                         margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
//                     >
//                         <defs>
//                             <linearGradient id="backlogGradient" x1="0" y1="0" x2="0" y2="1">
//                                 <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2} />
//                                 <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
//                             </linearGradient>
//                         </defs>

//                         <CartesianGrid
//                             strokeDasharray="3 3"
//                             stroke="#e2e8f0"
//                             vertical={false}
//                             strokeWidth={1}
//                         />

//                         <XAxis
//                             dataKey="month"
//                             axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
//                             tickLine={false}
//                             tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
//                             dy={10}
//                         />

//                         <YAxis
//                             yAxisId="left"
//                             axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
//                             tickLine={false}
//                             tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
//                             tickFormatter={(value) => `${value}`}
//                             label={{ value: 'Tickets', angle: -90, position: 'insideLeft', style: { fill: '#64748b' } }}
//                         />

//                         <YAxis
//                             yAxisId="right"
//                             orientation="right"
//                             axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
//                             tickLine={false}
//                             tick={{ fill: '#ef4444', fontSize: 12, fontWeight: 600 }}
//                             tickFormatter={(value) => `${value}`}
//                             label={{ value: 'Backlog', angle: 90, position: 'insideRight', style: { fill: '#ef4444' } }}
//                         />

//                         <Tooltip content={<CustomTooltip />} />

//                         <Legend
//                             wrapperStyle={{ paddingTop: '10px' }}
//                             textStyle={{ fontSize: '12px', color: '#475569' }}
//                         />

//                         {/* Opened Line */}
//                         <Line
//                             yAxisId="left"
//                             type="monotone"
//                             dataKey="opened"
//                             stroke="#3b82f6"
//                             strokeWidth={2}
//                             dot={{ fill: '#3b82f6', r: 4 }}
//                             activeDot={{ r: 6 }}
//                             name="Opened"
//                             isAnimationActive={true}
//                         />

//                         {/* Resolved Line */}
//                         <Line
//                             yAxisId="left"
//                             type="monotone"
//                             dataKey="resolved"
//                             stroke="#10b981"
//                             strokeWidth={2}
//                             dot={{ fill: '#10b981', r: 4 }}
//                             activeDot={{ r: 6 }}
//                             name="Resolved"
//                             isAnimationActive={true}
//                         />

//                         {/* Backlog Area */}
//                         <Line
//                             yAxisId="right"
//                             type="monotone"
//                             dataKey="backlog"
//                             stroke="#ef4444"
//                             strokeWidth={2.5}
//                             dot={{ fill: '#ef4444', r: 4 }}
//                             activeDot={{ r: 6 }}
//                             name="Backlog"
//                             isAnimationActive={true}
//                         />
//                     </ComposedChart>
//                 </ResponsiveContainer>
//             </div>
//         </div>
//     );
// };

// export default BacklogTrend;
