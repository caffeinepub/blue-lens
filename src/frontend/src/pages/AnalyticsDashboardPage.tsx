import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useRegions } from '@/queries/regions';
import { useWaterQualityScores } from '@/queries/waterQuality';
import { useAllViolations } from '@/queries/violations';
import { QueryState } from '@/components/state/QueryState';
import AnalyticsFilters from '@/components/analytics/AnalyticsFilters';
import QualityPercentages from '@/components/analytics/QualityPercentages';
import ComplianceTrendChart from '@/components/analytics/ComplianceTrendChart';
import RegionalPerformanceChart from '@/components/analytics/RegionalPerformanceChart';

export default function AnalyticsDashboardPage() {
  const regions = useRegions();
  const scores = useWaterQualityScores();
  const violations = useAllViolations();

  const [filters, setFilters] = useState({
    region: 'all',
    timeRange: '30d',
  });

  const isLoading = regions.isLoading || scores.isLoading || violations.isLoading;
  const error = regions.error || scores.error || violations.error;
  const isEmpty = !isLoading && (!regions.data || regions.data.length === 0);

  // Convert timeRange string to number of days
  const timeRangeDays = useMemo(() => {
    const match = filters.timeRange.match(/^(\d+)d$/);
    return match ? parseInt(match[1], 10) : 30;
  }, [filters.timeRange]);

  const handleExportData = () => {
    if (!regions.data || !scores.data || !violations.data) return;

    const csvData = [
      ['Region', 'Population', 'Quality Score', 'Active Violations', 'Status'],
      ...regions.data.map(region => {
        const score = scores.data?.find(s => Number(s.regionId) === Number(region.id));
        const regionViolations = violations.data?.filter(v => Number(v.regionId) === Number(region.id)) || [];
        const activeCount = regionViolations.filter(v => v.status === 'Active').length;
        const status = activeCount > 0 ? 'Non-Compliant' : 'Compliant';
        
        return [
          region.name,
          Number(region.population).toString(),
          score ? Number(score.score).toString() : 'N/A',
          activeCount.toString(),
          status,
        ];
      }),
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `water-quality-analytics-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-8 px-4">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Analytics & Insights</h1>
          <p className="text-muted-foreground">
            Comprehensive water quality trends and regional performance metrics
          </p>
        </div>
        <Button onClick={handleExportData} variant="outline" disabled={isEmpty || isLoading}>
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
      </div>

      <QueryState
        isLoading={isLoading}
        error={error as Error | null}
        isEmpty={isEmpty}
        emptyComponent={
          <div className="text-center py-12">
            <p className="text-muted-foreground">No analytics data available. Please check back later.</p>
          </div>
        }
        onRetry={() => {
          regions.refetch();
          scores.refetch();
          violations.refetch();
        }}
      >
        <div className="space-y-6">
          {/* Filters */}
          <AnalyticsFilters
            filters={filters}
            onFiltersChange={setFilters}
            regions={regions.data || []}
          />

          {/* Quality Percentages */}
          <QualityPercentages
            scores={scores.data || []}
            violations={violations.data || []}
            filters={filters}
          />

          {/* Compliance Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ComplianceTrendChart 
                scores={scores.data || []}
                violations={violations.data || []}
                timeRange={timeRangeDays}
              />
            </CardContent>
          </Card>

          {/* Regional Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Regional Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <RegionalPerformanceChart
                regions={regions.data || []}
                scores={scores.data || []}
                violations={violations.data || []}
                selectedRegion={filters.region}
              />
            </CardContent>
          </Card>
        </div>
      </QueryState>
    </div>
  );
}
