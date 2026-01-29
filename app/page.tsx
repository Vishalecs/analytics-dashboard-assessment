'use client';

import { useEffect, useState, useMemo } from 'react';
import { fetchEVData, type EVRecord } from '@/lib/data-fetcher';
import {
  calculateMetrics,
  generateChartData,
  getFilterOptions,
  filterData,
  type MetricsData,
  type ChartData,
  type FilterOptions,
} from '@/lib/data-processor';
import DashboardHeader from '@/components/dashboard-header';
import MetricsCards from '@/components/metrics-cards';
import DashboardFilters from '@/components/dashboard-filters';
import ChartsSection from '@/components/charts-section';
import DataTableSection from '@/components/data-table-section';
import LoadingState from '@/components/loading-state';
import ErrorState from '@/components/error-state';

/**
 * Main Dashboard Page
 * 
 * STATE MANAGEMENT EXPLANATION:
 * - We use useState for raw data and filter selections
 * - useMemo is used to compute expensive operations (metrics, charts) only when
 *   the underlying data or filters change, preventing unnecessary recalculations
 * - The data flows one direction: fetch -> process -> display
 * - Filters are applied after all data is loaded for performance
 */

export default function Dashboard() {
  const [rawData, setRawData] = useState<EVRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [selectedYear, setSelectedYear] = useState<number | undefined>();
  const [selectedManufacturer, setSelectedManufacturer] = useState<string | undefined>();
  const [selectedEvType, setSelectedEvType] = useState<string | undefined>();

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEVData();
        setRawData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
        console.error('Data loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Apply filters to data
  const filteredData = useMemo(() => {
    return filterData(rawData, {
      year: selectedYear,
      manufacturer: selectedManufacturer,
      evType: selectedEvType,
    });
  }, [rawData, selectedYear, selectedManufacturer, selectedEvType]);

  // Calculate metrics from filtered data
  const metrics: MetricsData = useMemo(() => {
    return calculateMetrics(filteredData.length > 0 ? filteredData : rawData);
  }, [filteredData, rawData]);

  // Generate chart data from filtered data
  const chartData: ChartData = useMemo(() => {
    return generateChartData(filteredData.length > 0 ? filteredData : rawData);
  }, [filteredData, rawData]);

  // Get available filter options
  const filterOptions: FilterOptions = useMemo(() => {
    return getFilterOptions(rawData);
  }, [rawData]);

  const displayData = filteredData.length > 0 ? filteredData : rawData;

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="relative flex-1 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8 animate-slide-in-up">
        {/* Metrics Cards */}
        <section className="animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
          <MetricsCards metrics={metrics} />
        </section>

        {/* Filters */}
        <section className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
          <DashboardFilters
            filterOptions={filterOptions}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            selectedManufacturer={selectedManufacturer}
            onManufacturerChange={setSelectedManufacturer}
            selectedEvType={selectedEvType}
            onEvTypeChange={setSelectedEvType}
          />
        </section>

        {/* Charts */}
        <section className="animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
          <ChartsSection chartData={chartData} />
        </section>

        {/* Data Table */}
        <section className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
          <DataTableSection data={displayData} />
        </section>
      </main>
    </div>
  );
}
