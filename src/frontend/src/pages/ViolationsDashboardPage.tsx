import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useActiveViolations, usePendingInvestigations, useResolvedViolations } from '@/queries/violations';
import { useRegions } from '@/queries/regions';
import { QueryState } from '@/components/state/QueryState';
import ViolationKpiCards from '@/components/violations/ViolationKpiCards';
import ViolationsTable from '@/components/violations/ViolationsTable';
import ViolationFilters from '@/components/violations/ViolationFilters';

export default function ViolationsDashboardPage() {
  const active = useActiveViolations();
  const pending = usePendingInvestigations();
  const resolved = useResolvedViolations();
  const regions = useRegions();

  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    region: 'all',
  });

  const allViolations = useMemo(() => {
    return [
      ...(active.data || []),
      ...(pending.data || []),
      ...(resolved.data || []),
    ];
  }, [active.data, pending.data, resolved.data]);

  const isLoading = active.isLoading || pending.isLoading || resolved.isLoading || regions.isLoading;
  const error = active.error || pending.error || resolved.error || regions.error;
  const isEmpty = !isLoading && allViolations.length === 0;

  // Create region lookup map
  const regionMap = useMemo(() => {
    const map = new Map<number, string>();
    (regions.data || []).forEach(region => {
      map.set(Number(region.id), region.name);
    });
    return map;
  }, [regions.data]);

  return (
    <div className="container py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Violation & Compliance Tracking</h1>
        <p className="text-muted-foreground">
          Monitor water quality violations, investigations, and resolution progress
        </p>
      </div>

      <QueryState
        isLoading={isLoading}
        error={error as Error | null}
        isEmpty={isEmpty}
        emptyComponent={
          <div className="text-center py-12">
            <p className="text-muted-foreground">No violations found. All systems are currently compliant.</p>
          </div>
        }
        onRetry={() => {
          active.refetch();
          pending.refetch();
          resolved.refetch();
          regions.refetch();
        }}
      >
        <div className="space-y-6">
          {/* KPI Cards */}
          <ViolationKpiCards
            activeCount={active.data?.length || 0}
            pendingCount={pending.data?.length || 0}
            resolvedCount={resolved.data?.length || 0}
            violations={allViolations}
          />

          {/* Filters and Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Violations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ViolationFilters
                filters={filters}
                onFiltersChange={setFilters}
                violations={allViolations}
              />
              <ViolationsTable 
                violations={allViolations} 
                filters={filters}
                regionMap={regionMap}
              />
            </CardContent>
          </Card>
        </div>
      </QueryState>
    </div>
  );
}
