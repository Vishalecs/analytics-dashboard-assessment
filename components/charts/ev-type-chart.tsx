/**
 * EV Type Distribution Chart Component
 * Pie chart showing BEV vs PHEV split
 */

'use client';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

interface EvTypeChartProps {
  data: Array<{ type: string; value: number }>;
}

const COLORS = ['#ff7722', '#ff9944'];

export default function EvTypeChart({ data }: EvTypeChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ type, percent }) =>
            `${type} ${(percent * 100).toFixed(1)}%`
          }
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '2px solid #ff7722',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(255, 119, 34, 0.2)',
          }}
          labelStyle={{ color: '#ffffff' }}
          formatter={(value) => [value, 'Count']}
        />
        <Legend wrapperStyle={{ color: '#ffffff' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
