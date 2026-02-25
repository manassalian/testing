import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts';
import { useChurnRiskRadar } from '@/hooks';

interface ChurnRiskRadarProps {
    customerId?: string;
}

const ChurnRiskRadar: React.FC<ChurnRiskRadarProps> = ({ customerId }) => {
    const { data } = useChurnRiskRadar(customerId);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} />
                <PolarRadiusAxis tick={{ fontSize: 10, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Radar dataKey="value" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
            </RadarChart>
        </ResponsiveContainer>
    );
};
export default ChurnRiskRadar;
