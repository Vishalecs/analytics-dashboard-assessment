'use client';

/**
 * Dashboard Filters Component
 * Allows users to filter data by year, manufacturer, and EV type
 * 
 * EXPLANATION:
 * - Filters are applied client-side using the filterData utility
 * - All charts and metrics update when filters change
 * - Uses controlled components so filter state is managed by parent
 * - Includes a clear filters button for quick reset
 */

import type { FilterOptions } from '@/lib/data-processor';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X } from 'lucide-react';

interface DashboardFiltersProps {
  filterOptions: FilterOptions;
  selectedYear?: number;
  onYearChange: (year: number | undefined) => void;
  selectedManufacturer?: string;
  onManufacturerChange: (manufacturer: string | undefined) => void;
  selectedEvType?: string;
  onEvTypeChange: (evType: string | undefined) => void;
}

export default function DashboardFilters({
  filterOptions,
  selectedYear,
  onYearChange,
  selectedManufacturer,
  onManufacturerChange,
  selectedEvType,
  onEvTypeChange,
}: DashboardFiltersProps) {
  const hasActiveFilters =
    selectedYear !== undefined ||
    selectedManufacturer !== undefined ||
    selectedEvType !== undefined;

  const handleClearFilters = () => {
    onYearChange(undefined);
    onManufacturerChange(undefined);
    onEvTypeChange(undefined);
  };

  return (
    <div className="mb-8 rounded-xl border border-orange-600/30 bg-gradient-to-br from-card to-card/80 p-8 shadow-lg shadow-orange-500/10 transition-all duration-300 ease-out hover:shadow-xl hover:shadow-orange-500/20">
      <div className="mb-8 flex items-center justify-between border-b border-orange-600/20 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <div className="w-1 h-6 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full" />
            Filters & Search
          </h2>
          <p className="mt-2 text-sm text-orange-400/80">Refine results by year, manufacturer, or vehicle type</p>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilters}
            className="gap-2 transition-all duration-300 ease-out hover:bg-orange-600/30 text-orange-400 hover:text-orange-300 px-4 py-2 rounded-lg border border-orange-600/30"
          >
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Year Filter - Left */}
        <div className="group">
          <label className="mb-3 block text-sm font-semibold text-orange-400 uppercase tracking-wider">
            Model Year
          </label>
          <Select
            value={selectedYear?.toString() || 'allYears'}
            onValueChange={(value) =>
              onYearChange(value === 'allYears' ? undefined : parseInt(value, 10))
            }
          >
            <SelectTrigger className="border-orange-600/30 bg-muted/50 hover:border-orange-500/50 focus:border-orange-500 focus:ring-orange-500/20 transition-all duration-300">
              <SelectValue placeholder="All Years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allYears">All Years</SelectItem>
              {filterOptions.years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Manufacturer Filter - Center */}
        <div className="group sm:justify-self-center">
          <label className="mb-3 block text-sm font-semibold text-orange-400 uppercase tracking-wider">
            Manufacturer
          </label>
          <Select
            value={selectedManufacturer || 'allManufacturers'}
            onValueChange={(value) =>
              onManufacturerChange(value === 'allManufacturers' ? undefined : value)
            }
          >
            <SelectTrigger className="border-orange-600/30 bg-muted/50 hover:border-orange-500/50 focus:border-orange-500 focus:ring-orange-500/20 transition-all duration-300">
              <SelectValue placeholder="All Manufacturers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allManufacturers">All Manufacturers</SelectItem>
              {filterOptions.manufacturers.map((manufacturer) => (
                <SelectItem key={manufacturer} value={manufacturer}>
                  {manufacturer}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* EV Type Filter - Right */}
        <div className="group sm:justify-self-end">
          <label className="mb-3 block text-sm font-semibold text-orange-400 uppercase tracking-wider">
            Vehicle Type
          </label>
          <Select
            value={selectedEvType || 'allTypes'}
            onValueChange={(value) =>
              onEvTypeChange(value === 'allTypes' ? undefined : value)
            }
          >
            <SelectTrigger className="border-orange-600/30 bg-muted/50 hover:border-orange-500/50 focus:border-orange-500 focus:ring-orange-500/20 transition-all duration-300">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allTypes">All Types</SelectItem>
              {filterOptions.evTypes.map((evType) => (
                <SelectItem key={evType} value={evType}>
                  {evType === 'Battery Electric Vehicle (BEV)'
                    ? 'BEV'
                    : evType === 'Plug-in Hybrid Electric Vehicle (PHEV)'
                      ? 'PHEV'
                      : evType}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
