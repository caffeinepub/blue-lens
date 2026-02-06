import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import type { Region } from '@/backend';

interface MapFiltersProps {
  filters: {
    region: string;
    compliance: string;
    hasViolations: string;
    layers: {
      waterQuality: boolean;
      violations: boolean;
      compliance: boolean;
      waterSystems: boolean;
    };
  };
  onFiltersChange: (filters: any) => void;
  regions: Region[];
}

export default function MapFilters({ filters, onFiltersChange, regions }: MapFiltersProps) {
  const updateFilter = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const updateLayer = (layer: string, value: boolean) => {
    onFiltersChange({
      ...filters,
      layers: { ...filters.layers, [layer]: value },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Filters & Layers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Region Filter */}
        <div className="space-y-2">
          <Label>Region</Label>
          <Select value={filters.region} onValueChange={(v) => updateFilter('region', v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              {regions.map((region) => (
                <SelectItem key={Number(region.id)} value={region.name}>
                  {region.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Violations Filter */}
        <div className="space-y-2">
          <Label>Violations</Label>
          <Select value={filters.hasViolations} onValueChange={(v) => updateFilter('hasViolations', v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="yes">Has Violations</SelectItem>
              <SelectItem value="no">No Violations</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Layer Toggles */}
        <div className="space-y-4">
          <Label className="text-base font-semibold">Map Layers</Label>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="layer-quality" className="font-normal cursor-pointer">
              Water Quality
            </Label>
            <Switch
              id="layer-quality"
              checked={filters.layers.waterQuality}
              onCheckedChange={(v) => updateLayer('waterQuality', v)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="layer-violations" className="font-normal cursor-pointer">
              Violations
            </Label>
            <Switch
              id="layer-violations"
              checked={filters.layers.violations}
              onCheckedChange={(v) => updateLayer('violations', v)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="layer-compliance" className="font-normal cursor-pointer">
              Compliance Status
            </Label>
            <Switch
              id="layer-compliance"
              checked={filters.layers.compliance}
              onCheckedChange={(v) => updateLayer('compliance', v)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="layer-systems" className="font-normal cursor-pointer">
              Water Systems
            </Label>
            <Switch
              id="layer-systems"
              checked={filters.layers.waterSystems}
              onCheckedChange={(v) => updateLayer('waterSystems', v)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
