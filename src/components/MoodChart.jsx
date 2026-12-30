import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const SCORE_LABELS = {
  1: 'Stressed',
  2: 'Sad',
  3: 'Okay',
  4: 'Calm',
  5: 'Happy',
};

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-white border border-purple-100 rounded-2xl px-3.5 py-2.5 shadow-md text-xs">
      <p className="font-bold text-[#1F1A2E]">
        {item.day} ({item.date})
      </p>
      <p className="text-[#7B4CE2] font-semibold mt-0.5">
        Mood: {item.moodKey}
      </p>
      {item.note && (
        <p className="text-[#6E687E] mt-1 max-w-[180px] truncate">{item.note}</p>
      )}
    </div>
  );
}

export default function MoodChart({ data }) {
  return (
    <div className="w-full min-w-0 h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="glowlyBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B4CE2" stopOpacity={1} />
              <stop offset="100%" stopColor="#C4B0F8" stopOpacity={0.85} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1ECFE" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6E687E', fontSize: 12, fontWeight: 600 }}
          />
          <YAxis
            domain={[0, 5]}
            ticks={[1, 2, 3, 4, 5]}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => SCORE_LABELS[v]?.slice(0, 3) || v}
            tick={{ fill: '#6E687E', fontSize: 11 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F6F2FF' }} />
          <Bar
            dataKey="score"
            fill="url(#glowlyBarGradient)"
            radius={[12, 12, 6, 6]}
            maxBarSize={38}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
