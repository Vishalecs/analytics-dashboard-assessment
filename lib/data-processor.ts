/**
 * Data Processor Utility
 * Aggregates and processes raw EV data for dashboard metrics and charts
 * 
 * EXPLANATION: We process the raw data into aggregated metrics to avoid
 * recalculating the same metrics on every render. This improves performance
 * and keeps the dashboard components simple and focused on visualization.
 */

import type { EVRecord } from './data-fetcher';

export interface MetricsData {
  totalVehicles: number;
  uniqueManufacturers: number;
  uniqueModels: number;
  avgElectricRange: number;
  bevCount: number;
  phevCount: number;
}

export interface ChartData {
  yearData: Array<{ year: number; count: number }>;
  manufacturerData: Array<{ make: string; count: number }>;
  evTypeData: Array<{ type: string; value: number }>;
  modelData: Array<{ model: string; count: number }>;
  cafvData: Array<{ eligibility: string; count: number }>;
}

export interface FilterOptions {
  years: number[];
  manufacturers: string[];
  evTypes: string[];
}

/**
 * Calculates key metrics from the entire dataset
 */
export function calculateMetrics(data: EVRecord[]): MetricsData {
  let totalVehicles = 0;
  let bevCount = 0;
  let phevCount = 0;
  let totalRange = 0;
  let rangeCount = 0;

  const manufacturersSet = new Set<string>();
  const modelsSet = new Set<string>();

  for (const record of data) {
    totalVehicles++;

    // Count vehicle types
    const evType = record['Electric Vehicle Type'];
    if (evType === 'Battery Electric Vehicle (BEV)') {
      bevCount++;
    } else if (evType === 'Plug-in Hybrid Electric Vehicle (PHEV)') {
      phevCount++;
    }

    // Unique makes and models
    if (record.Make) manufacturersSet.add(record.Make);
    if (record.Model) modelsSet.add(record.Model);

    // Calculate average range
    const range = parseInt(record['Electric Range'], 10);
    if (!isNaN(range)) {
      totalRange += range;
      rangeCount++;
    }
  }

  return {
    totalVehicles,
    uniqueManufacturers: manufacturersSet.size,
    uniqueModels: modelsSet.size,
    avgElectricRange: rangeCount > 0 ? Math.round(totalRange / rangeCount) : 0,
    bevCount,
    phevCount,
  };
}

/**
 * Generates all chart data from the dataset
 */
export function generateChartData(data: EVRecord[]): ChartData {
  const yearMap = new Map<number, number>();
  const manufacturerMap = new Map<string, number>();
  const evTypeMap = new Map<string, number>();
  const modelMap = new Map<string, number>();
  const cafvMap = new Map<string, number>();

  for (const record of data) {
    // Year data
    const year = parseInt(record['Model Year'], 10);
    if (!isNaN(year)) {
      yearMap.set(year, (yearMap.get(year) || 0) + 1);
    }

    // Manufacturer data
    if (record.Make) {
      manufacturerMap.set(record.Make, (manufacturerMap.get(record.Make) || 0) + 1);
    }

    // EV Type data
    const evType = record['Electric Vehicle Type'];
    if (evType) {
      evTypeMap.set(evType, (evTypeMap.get(evType) || 0) + 1);
    }

    // Model data
    if (record.Model) {
      modelMap.set(record.Model, (modelMap.get(record.Model) || 0) + 1);
    }

    // CAFV Eligibility data
    const cafv = record['Clean Fuel Vehicle (CFV) Eligibility'] || 'Unknown';
    cafvMap.set(cafv, (cafvMap.get(cafv) || 0) + 1);
  }

  return {
    yearData: Array.from(yearMap.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => a.year - b.year),

    manufacturerData: Array.from(manufacturerMap.entries())
      .map(([make, count]) => ({ make, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),

    evTypeData: Array.from(evTypeMap.entries()).map(([type, value]) => ({
      type: type === 'Battery Electric Vehicle (BEV)' ? 'BEV' : type === 'Plug-in Hybrid Electric Vehicle (PHEV)' ? 'PHEV' : type,
      value,
    })),

    modelData: Array.from(modelMap.entries())
      .map(([model, count]) => ({ model, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),

    cafvData: Array.from(cafvMap.entries())
      .map(([eligibility, count]) => ({ eligibility, count }))
      .sort((a, b) => b.count - a.count),
  };
}

/**
 * Extracts available filter options from the dataset
 */
export function getFilterOptions(data: EVRecord[]): FilterOptions {
  const yearsSet = new Set<number>();
  const manufacturersSet = new Set<string>();
  const evTypesSet = new Set<string>();

  for (const record of data) {
    const year = parseInt(record['Model Year'], 10);
    if (!isNaN(year)) yearsSet.add(year);

    if (record.Make) manufacturersSet.add(record.Make);

    if (record['Electric Vehicle Type']) {
      evTypesSet.add(record['Electric Vehicle Type']);
    }
  }

  return {
    years: Array.from(yearsSet).sort((a, b) => a - b),
    manufacturers: Array.from(manufacturersSet).sort(),
    evTypes: Array.from(evTypesSet).sort(),
  };
}

/**
 * Filters the dataset based on selected criteria
 */
export function filterData(
  data: EVRecord[],
  filters: {
    year?: number;
    manufacturer?: string;
    evType?: string;
  }
): EVRecord[] {
  return data.filter((record) => {
    if (filters.year) {
      const recordYear = parseInt(record['Model Year'], 10);
      if (recordYear !== filters.year) return false;
    }

    if (filters.manufacturer && record.Make !== filters.manufacturer) {
      return false;
    }

    if (filters.evType && record['Electric Vehicle Type'] !== filters.evType) {
      return false;
    }

    return true;
  });
}
