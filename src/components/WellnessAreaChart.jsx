import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts';

export default function WellnessAreaChart({ data }) {
  return (
    <div className="w-full min-w-0 h-28">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
          <defs>
            <linearGradient id="wellnessAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B4CE2" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#7B4CE2" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6E687E', fontSize: 11, fontWeight: 500 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#EAE0FF',
              borderRadius: '14px',
              fontSize: '12px',
            }}
            formatter={(value) => [`${value}%`, 'Wellness']}
          />
          <Area
            type="monotone"
            dataKey="wellness"
            stroke="#7B4CE2"
            strokeWidth={2.5}
            fill="url(#wellnessAreaGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
