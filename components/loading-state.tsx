/**
 * Loading State Component
 * Shows a skeleton loading experience while data is being fetched
 */

import { Skeleton } from '@/components/ui/skeleton';

export default function LoadingState() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative border-b border-border bg-background px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-lg" />
            <div className="flex-1">
              <Skeleton className="h-9 w-64 rounded" />
              <Skeleton className="mt-2 h-4 w-96 rounded" />
            </div>
          </div>
        </div>
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg animate-pulse-glow" />
          ))}
        </div>

        {/* Filters */}
        <Skeleton className="h-40 rounded-lg animate-pulse-glow" />

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-80 rounded-lg animate-pulse-glow" />
          ))}
        </div>

        {/* Table */}
        <Skeleton className="h-96 rounded-lg animate-pulse-glow" />
      </main>
    </div>
  );
}
