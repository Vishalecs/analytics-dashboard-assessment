/**
 * Manufacturer Chart Component
 * Horizontal bar chart showing top 10 manufacturers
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

interface ManufacturerChartProps {
  data: Array<{ make: string; count: number }>;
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

export default function ManufacturerChart({
  data,
}: ManufacturerChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  // Reverse for horizontal bar chart (top of chart = highest count)
  const chartData = [...data].reverse();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis
          type="number"
          stroke="#ffffff"
          style={{ fontSize: '12px', fill: '#ffffff' }}
        />
        <YAxis
          dataKey="make"
          type="category"
          width={95}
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
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
