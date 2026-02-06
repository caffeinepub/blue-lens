import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Clock, CheckCircle2, TrendingUp } from 'lucide-react';
import type { Violation } from '@/backend';
import { Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface ViolationKpiCardsProps {
  activeCount: number;
  pendingCount: number;
  resolvedCount: number;
  violations: Violation[];
}

export default function ViolationKpiCards({
  activeCount,
  pendingCount,
  resolvedCount,
  violations,
}: ViolationKpiCardsProps) {
  // Calculate average resolution time
  const resolvedViolations = violations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Resolved && v.resolved);
  const avgResolutionTime = resolvedViolations.length > 0
    ? resolvedViolations.reduce((sum, v) => {
        const reported = Number(v.reported) / 1000000;
        const resolved = v.resolved ? Number(v.resolved) / 1000000 : reported;
        const days = Math.floor((resolved - reported) / (1000 * 60 * 60 * 24));
        return sum + days;
      }, 0) / resolvedViolations.length
    : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Violations</CardTitle>
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeCount}</div>
          <p className="text-xs text-muted-foreground">
            Require immediate attention
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Investigations</CardTitle>
          <Clock className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{pendingCount}</div>
          <p className="text-xs text-muted-foreground">
            Under review by authorities
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{resolvedCount}</div>
          <p className="text-xs text-muted-foreground">
            Successfully addressed
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Resolution Time</CardTitle>
          <TrendingUp className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{Math.round(avgResolutionTime)}</div>
          <p className="text-xs text-muted-foreground">
            days to resolve
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
