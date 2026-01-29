/**
 * Charts Section Component
 * Displays all five visualizations required for the dashboard
 * 
 * EXPLANATION OF CHART SELECTIONS:
 * 
 * 1. Vehicle Count by Model Year (Line Chart):
 *    - Shows EV market growth over time
 *    - Line chart reveals trends and acceleration of adoption
 *    - Helps identify inflection points in EV popularity
 * 
 * 2. Top 10 Manufacturers (Bar Chart):
 *    - Identifies market leaders
 *    - Horizontal bar chart makes long names readable
 *    - Competition and market concentration visible at a glance
 * 
 * 3. EV Type Distribution (Pie Chart):
 *    - Shows the split between BEV and PHEV
 *    - Pie charts excel at part-to-whole relationships
 *    - Provides context about consumer preferences
 * 
 * 4. Top 10 Models (Bar Chart):
 *    - Reveals consumer favorites
 *    - Bars allow easy comparison across many categories
 *    - Helps identify best-selling models
 * 
 * 5. CAFV Eligibility (Pie Chart):
 *    - Shows clean fuel vehicle certification status
 *    - Important regulatory and incentive information
 *    - Pie chart shows categorical distribution
 */

import type { ChartData } from '@/lib/data-processor';
import YearTrendChart from '@/components/charts/year-trend-chart';
import ManufacturerChart from '@/components/charts/manufacturer-chart';
import EvTypeChart from '@/components/charts/ev-type-chart';
import ModelChart from '@/components/charts/model-chart';
import CafvChart from '@/components/charts/cafv-chart';

interface ChartsSectionProps {
  chartData: ChartData;
}

export default function ChartsSection({ chartData }: ChartsSectionProps) {
  return (
    <div className="mb-8">
      <h2 className="mb-6 text-3xl font-bold text-white">
        Analytics & Insights
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Year Trend */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out pointer-events-none" />
          <h3 className="relative mb-4 font-bold text-white">Vehicle Count by Model Year</h3>
          <div className="relative"><YearTrendChart data={chartData.yearData} /></div>
          <p className="relative mt-4 text-xs text-muted-foreground">
            Line chart showing EV adoption growth over time. Steeper slopes
            indicate accelerating market adoption in those years.
          </p>
        </div>

        {/* Manufacturers */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out pointer-events-none" />
          <h3 className="relative mb-4 font-bold text-white">Top 10 Manufacturers</h3>
          <div className="relative"><ManufacturerChart data={chartData.manufacturerData} /></div>
          <p className="relative mt-4 text-xs text-muted-foreground">
            Horizontal bar chart showing market leaders. Market concentration
            and competitive dynamics are evident from the bar lengths.
          </p>
        </div>

        {/* EV Type Distribution */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out pointer-events-none" />
          <h3 className="relative mb-4 font-bold text-white">Vehicle Type Distribution</h3>
          <div className="relative"><EvTypeChart data={chartData.evTypeData} /></div>
          <p className="relative mt-4 text-xs text-muted-foreground">
            Pie chart illustrating the proportion of Battery Electric Vehicles
            (BEV) vs Plug-in Hybrid Electric Vehicles (PHEV) in the dataset.
          </p>
        </div>

        {/* Models */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out pointer-events-none" />
          <h3 className="relative mb-4 font-bold text-white">Top 10 Models</h3>
          <div className="relative"><ModelChart data={chartData.modelData} /></div>
          <p className="relative mt-4 text-xs text-muted-foreground">
            Bar chart showing the most popular EV models by count. Consumer
            preferences and best sellers are clearly identifiable.
          </p>
        </div>

        {/* CAFV Eligibility - Full Width */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 overflow-hidden relative lg:col-span-2">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out pointer-events-none" />
          <h3 className="relative mb-4 font-bold text-white">CAFV Eligibility Distribution</h3>
          <div className="relative"><CafvChart data={chartData.cafvData} /></div>
          <p className="relative mt-4 text-xs text-muted-foreground">
            Distribution of Clean Fuel Vehicle (CFV) eligibility status.
            Important for understanding government incentive and environmental
            certification status.
          </p>
        </div>
      </div>
    </div>
  );
}
