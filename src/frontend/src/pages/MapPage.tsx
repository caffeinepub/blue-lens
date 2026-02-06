import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRegions } from '@/queries/regions';
import { useWaterQualityScores } from '@/queries/waterQuality';
import { useAllViolations } from '@/queries/violations';
import { QueryState } from '@/components/state/QueryState';
import MapFilters from '@/components/map/MapFilters';
import PrototypeMapCanvas from '@/components/map/PrototypeMapCanvas';
import LocationDetailSheet from '@/components/map/LocationDetailSheet';
import type { Region } from '@/backend';
import { Variant_Active_PendingInvestigation_Resolved } from '@/backend';

export default function MapPage() {
  const regions = useRegions();
  const scores = useWaterQualityScores();
  const violations = useAllViolations();

  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [filters, setFilters] = useState({
    region: 'all',
    compliance: 'all',
    hasViolations: 'all',
    layers: {
      waterQuality: true,
      violations: true,
      compliance: true,
      waterSystems: true,
    },
  });

  const filteredRegions = useMemo(() => {
    if (!regions.data || regions.data.length === 0) return [];
    
    let filtered = [...regions.data];

    if (filters.region !== 'all') {
      filtered = filtered.filter(r => r.name === filters.region);
    }

    if (filters.hasViolations !== 'all' && violations.data && violations.data.length > 0) {
      const regionIdsWithViolations = new Set(
        violations.data
          .filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active || v.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation)
          .map(v => Number(v.regionId))
      );
      
      if (filters.hasViolations === 'yes') {
        filtered = filtered.filter(r => regionIdsWithViolations.has(Number(r.id)));
      } else {
        filtered = filtered.filter(r => !regionIdsWithViolations.has(Number(r.id)));
      }
    }

    return filtered;
  }, [regions.data, filters, violations.data]);

  const isLoading = regions.isLoading || scores.isLoading || violations.isLoading;
  const error = regions.error || scores.error || violations.error;
  const isEmpty = !isLoading && (!regions.data || regions.data.length === 0);

  return (
    <div className="container py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Interactive Water Quality Map</h1>
        <p className="text-muted-foreground">
          Explore water quality data, violations, and compliance status across regions
        </p>
      </div>

      <QueryState
        isLoading={isLoading}
        error={error as Error | null}
        isEmpty={isEmpty}
        emptyComponent={
          <div className="text-center py-12">
            <p className="text-muted-foreground">No regions found. Please check back later.</p>
          </div>
        }
        onRetry={() => {
          regions.refetch();
          scores.refetch();
          violations.refetch();
        }}
      >
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <MapFilters
              filters={filters}
              onFiltersChange={setFilters}
              regions={regions.data || []}
            />
          </div>

          {/* Map Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Water Quality Map</CardTitle>
                  <Badge variant="secondary">
                    {filteredRegions.length} {filteredRegions.length === 1 ? 'Region' : 'Regions'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <PrototypeMapCanvas
                  regions={filteredRegions}
                  scores={scores.data || []}
                  violations={violations.data || []}
                  layers={filters.layers}
                  onRegionClick={setSelectedRegion}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </QueryState>

      {/* Location Detail Sheet */}
      <LocationDetailSheet
        region={selectedRegion}
        score={scores.data?.find(s => Number(s.regionId) === Number(selectedRegion?.id))}
        violations={(violations.data || []).filter(v => Number(v.regionId) === Number(selectedRegion?.id))}
        open={!!selectedRegion}
        onOpenChange={(open) => !open && setSelectedRegion(null)}
      />
    </div>
  );
}
