/**
 * Model Chart Component
 * Bar chart showing top 10 most popular models
 */

'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface ModelChartProps {
  data: Array<{ model: string; count: number }>;
}

const COLORS = [
  '#ff7722',
  '#ff9944',
  '#ffaa55',
  '#dd6611',
  '#ee8833',
  '#ff7722',
  '#ff9944',
  '#ffaa55',
  '#dd6611',
  '#ee8833',
];

export default function ModelChart({ data }: ModelChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis
          dataKey="model"
          angle={-45}
          textAnchor="end"
          height={100}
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
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(255, 119, 34, 0.2)',
          }}
          labelStyle={{ color: '#ffffff' }}
          formatter={(value) => [value, 'Count']}
        />
        <Bar dataKey="count" fill="var(--color-primary)">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
