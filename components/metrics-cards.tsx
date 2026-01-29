import React from "react"
/**
 * Metrics Cards Component
 * Displays key summary statistics about the EV dataset
 * 
 * EXPLANATION:
 * - Each card represents a critical metric
 * - Metrics are calculated from the full dataset (or filtered if filters are applied)
 * - Uses a responsive grid layout that adapts to mobile/tablet/desktop
 * - Icons provide visual context for each metric
 */

import type { MetricsData } from '@/lib/data-processor';
import {
  TrendingUp,
  Factory,
  Zap,
  Gauge,
  Battery,
  Plug,
} from 'lucide-react';

interface MetricsCardsProps {
  metrics: MetricsData;
}

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
}

function MetricCard({ label, value, icon, description }: MetricCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-orange-600/20 bg-gradient-to-br from-card via-card/95 to-card/80 p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/15">
      {/* subtle glow + noise-like overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,146,60,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent" />
      </div>

      {/* top highlight line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent opacity-40" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            {label}
          </p>
          <p className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {description && (
            <p className="mt-2 text-xs text-muted-foreground/90">{description}</p>
          )}
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-xl bg-orange-500/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-gradient-to-br from-orange-600/25 to-orange-600/10 shadow-lg shadow-orange-500/10 transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-orange-400/50 group-hover:bg-orange-600/25">
            <div className="text-orange-400">{icon}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MetricsCards({ metrics }: MetricsCardsProps) {
  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        <MetricCard
          label="Total Vehicles"
          value={metrics.totalVehicles}
          icon={<TrendingUp className="h-6 w-6" />}
          description="Total EV records"
        />
        <MetricCard
          label="Manufacturers"
          value={metrics.uniqueManufacturers}
          icon={<Factory className="h-6 w-6" />}
          description="Unique makes"
        />
        <MetricCard
          label="Models"
          value={metrics.uniqueModels}
          icon={<Zap className="h-6 w-6" />}
          description="Unique models"
        />
        <MetricCard
          label="Avg Range"
          value={`${metrics.avgElectricRange} mi`}
          icon={<Gauge className="h-6 w-6" />}
          description="Average electric range"
        />
        <MetricCard
          label="BEV"
          value={metrics.bevCount}
          icon={<Battery className="h-6 w-6" />}
          description="Battery electric vehicles"
        />
        <MetricCard
          label="PHEV"
          value={metrics.phevCount}
          icon={<Plug className="h-6 w-6" />}
          description="Plug-in hybrids"
        />
      </div>
    </div>
  );
}
