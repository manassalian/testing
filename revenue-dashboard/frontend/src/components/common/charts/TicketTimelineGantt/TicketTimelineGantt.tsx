import React from 'react';
import { useTicketTimeline } from '@/hooks';

const colors: Record<string, string> = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };

const TicketTimelineGantt: React.FC = () => {
    const { tickets, maxDays } = useTicketTimeline();

    return (
        <div className="w-full h-full p-4 overflow-auto">
            <div className="min-w-[400px]">
                {/* Timeline Header */}
                <div className="flex mb-3">
                    <div className="w-24 text-xs font-bold text-slate-600">Ticket</div>
                    <div className="flex-1 flex">
                        {Array.from({ length: maxDays }, (_, i) => (
                            <div key={i} className="flex-1 text-center text-xs text-slate-400 font-semibold">
                                {i + 1}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Gantt Rows */}
                {tickets.map(ticket => (
                    <div key={ticket.id} className="flex items-center mb-2">
                        <div className="w-24 text-xs font-bold text-slate-700">{ticket.id}</div>
                        <div className="flex-1 relative h-8 bg-slate-50 rounded">
                            <div
                                className="absolute h-6 top-1 rounded shadow-sm"
                                style={{
                                    left: `${(ticket.start / maxDays) * 100}%`,
                                    width: `${(ticket.duration / maxDays) * 100}%`,
                                    backgroundColor: colors[ticket.severity] ?? '#94a3b8'
                                }}
                            >
                                <span className="text-xs font-semibold text-white px-2 leading-6 truncate block">
                                    {ticket.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Legend */}
                <div className="flex gap-4 mt-4 justify-center">
                    {Object.entries(colors).map(([severity, color]) => (
                        <div key={severity} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
                            <span className="text-xs font-semibold text-slate-700">{severity}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TicketTimelineGantt;
