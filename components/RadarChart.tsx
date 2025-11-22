import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { PersonalityVector } from '../types';

interface Props {
  data: PersonalityVector;
  labels: { [key: string]: string };
}

const VectorRadar: React.FC<Props> = ({ data, labels }) => {
  // Transform the flat object into an array for Recharts
  const chartData = Object.entries(data).map(([key, value]) => ({
    subject: labels[key] || key, // Use localized label if available
    fullLabel: key,
    A: value,
    fullMark: 100,
  }));

  return (
    <div className="w-full h-[300px] md:h-[400px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 11 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="#8b5cf6"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
            itemStyle={{ color: '#c4b5fd' }}
          />
        </RadarChart>
      </ResponsiveContainer>
      
      {/* Aesthetic Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-mystic-dark opacity-20" />
    </div>
  );
};

export default VectorRadar;