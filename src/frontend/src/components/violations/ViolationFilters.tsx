import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Violation } from '@/backend';

interface ViolationFiltersProps {
  filters: {
    status: string;
    type: string;
    region: string;
  };
  onFiltersChange: (filters: any) => void;
  violations: Violation[];
}

export default function ViolationFilters({ filters, onFiltersChange, violations }: ViolationFiltersProps) {
  const updateFilter = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const uniqueRegions = Array.from(new Set(violations.map(v => Number(v.regionId)))).sort();

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="space-y-2">
        <Label>Status</Label>
        <Select value={filters.status} onValueChange={(v) => updateFilter('status', v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending Investigation</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Type</Label>
        <Select value={filters.type} onValueChange={(v) => updateFilter('type', v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="boil">Boil Water Notice</SelectItem>
            <SelectItem value="ecoli">E. Coli Contamination</SelectItem>
            <SelectItem value="lead">Lead Contamination</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Region</Label>
        <Select value={filters.region} onValueChange={(v) => updateFilter('region', v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Regions</SelectItem>
            {uniqueRegions.map((regionId) => (
              <SelectItem key={regionId} value={regionId.toString()}>
                Region {regionId}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
