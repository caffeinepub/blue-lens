import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import type { WaterQualityScore, Violation } from '@/backend';
import { Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface QualityPercentagesProps {
  scores: WaterQualityScore[];
  violations: Violation[];
  filters: {
    region: string;
    timeRange: string;
  };
}

export default function QualityPercentages({ scores, violations, filters }: QualityPercentagesProps) {
  const stats = useMemo(() => {
    let filteredScores = scores;
    let filteredViolations = violations;

    if (filters.region !== 'all') {
      const regionId = parseInt(filters.region);
      filteredScores = scores.filter(s => Number(s.regionId) === regionId);
      filteredViolations = violations.filter(v => Number(v.regionId) === regionId);
    }

    const totalRegions = new Set([
      ...filteredScores.map(s => Number(s.regionId)),
      ...filteredViolations.map(v => Number(v.regionId)),
    ]).size;

    const regionsWithViolations = new Set(
      filteredViolations
        .filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active || v.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation)
        .map(v => Number(v.regionId))
    ).size;

    const compliantRegions = totalRegions - regionsWithViolations;
    const compliantPercentage = totalRegions > 0 ? (compliantRegions / totalRegions) * 100 : 0;

    return {
      totalRegions,
      compliantRegions,
      nonCompliantRegions: regionsWithViolations,
      compliantPercentage,
    };
  }, [scores, violations, filters]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Compliant Systems</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold mb-2">
            {stats.compliantPercentage.toFixed(1)}%
          </div>
          <Progress value={stats.compliantPercentage} className="mb-2" />
          <p className="text-xs text-muted-foreground">
            {stats.compliantRegions} of {stats.totalRegions} regions meet all standards
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Non-Compliant Systems</CardTitle>
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold mb-2">
            {(100 - stats.compliantPercentage).toFixed(1)}%
          </div>
          <Progress value={100 - stats.compliantPercentage} className="mb-2" />
          <p className="text-xs text-muted-foreground">
            {stats.nonCompliantRegions} regions have active violations
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
