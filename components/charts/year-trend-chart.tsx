/**
 * Year Trend Chart Component
 * Line chart showing vehicle count progression over model years
 */

'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface YearTrendChartProps {
  data: Array<{ year: number; count: number }>;
}

export default function YearTrendChart({ data }: YearTrendChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff7722" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#ff7722" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
        <XAxis
          dataKey="year"
          stroke="#ffffff"
          style={{ fontSize: '12px', fill: '#ffffff' }}
        />
        <YAxis
          stroke="#ffffff"
          style={{ fontSize: '12px', fill: '#ffffff' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '2px solid #ff7722',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(255, 119, 34, 0.2)',
          }}
          labelStyle={{ color: '#ffffff' }}
          formatter={(value) => [value, 'Count']}
        />
        <Legend wrapperStyle={{ color: '#ffffff' }} />
        <Line
          type="monotone"
          dataKey="count"
          stroke="#ff7722"
          strokeWidth={3}
          dot={{ fill: '#ff7722', r: 5, opacity: 0.8 }}
          activeDot={{ r: 7, fill: '#ff9944' }}
          name="Vehicle Count"
          isAnimationActive={true}
          animationDuration={800}
          fill="url(#colorGradient)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
