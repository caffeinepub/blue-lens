import { useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Violation } from '@/backend';
import { ViolationType, Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface ViolationsTableProps {
  violations: Violation[];
  filters: {
    status: string;
    type: string;
    region: string;
  };
  regionMap: Map<number, string>;
}

export default function ViolationsTable({ violations, filters, regionMap }: ViolationsTableProps) {
  const filteredViolations = useMemo(() => {
    return violations.filter((v) => {
      if (filters.status !== 'all') {
        if (filters.status === 'active' && v.status !== Variant_Active_PendingInvestigation_Resolved.Active) return false;
        if (filters.status === 'pending' && v.status !== Variant_Active_PendingInvestigation_Resolved.PendingInvestigation) return false;
        if (filters.status === 'resolved' && v.status !== Variant_Active_PendingInvestigation_Resolved.Resolved) return false;
      }

      if (filters.type !== 'all') {
        if (filters.type === 'boil' && v.vtype !== ViolationType.BoilWaterNotice) return false;
        if (filters.type === 'ecoli' && v.vtype !== ViolationType.EColiContamination) return false;
        if (filters.type === 'lead' && v.vtype !== ViolationType.LeadContamination) return false;
      }

      if (filters.region !== 'all' && Number(v.regionId).toString() !== filters.region) {
        return false;
      }

      return true;
    });
  }, [violations, filters]);

  const formatViolationType = (vtype: ViolationType) => {
    switch (vtype) {
      case ViolationType.BoilWaterNotice:
        return 'Boil Water Notice';
      case ViolationType.EColiContamination:
        return 'E. Coli Contamination';
      case ViolationType.LeadContamination:
        return 'Lead Contamination';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1000000).toLocaleDateString();
  };

  const getRegionName = (regionId: bigint) => {
    const name = regionMap.get(Number(regionId));
    return name || `Region ${Number(regionId)}`;
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Region</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Reported</TableHead>
            <TableHead>Resolved</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredViolations.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                No violations match the selected filters
              </TableCell>
            </TableRow>
          ) : (
            filteredViolations.map((violation) => (
              <TableRow key={Number(violation.id)}>
                <TableCell className="font-medium">
                  {formatViolationType(violation.vtype)}
                </TableCell>
                <TableCell>{getRegionName(violation.regionId)}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      violation.status === Variant_Active_PendingInvestigation_Resolved.Active
                        ? 'destructive'
                        : violation.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation
                        ? 'default'
                        : 'secondary'
                    }
                  >
                    {violation.status === Variant_Active_PendingInvestigation_Resolved.Active && 'Active'}
                    {violation.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation && 'Investigating'}
                    {violation.status === Variant_Active_PendingInvestigation_Resolved.Resolved && 'Resolved'}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(violation.reported)}</TableCell>
                <TableCell>
                  {violation.resolved ? formatDate(violation.resolved) : '—'}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
