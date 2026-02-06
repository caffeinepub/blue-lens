import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplet, Users, AlertTriangle, CheckCircle2, Clock, Info } from 'lucide-react';
import type { Region, WaterQualityScore, Violation } from '@/backend';
import { ViolationType, Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface LocationDetailSheetProps {
  region: Region | null;
  score?: WaterQualityScore;
  violations: Violation[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LocationDetailSheet({
  region,
  score,
  violations,
  open,
  onOpenChange,
}: LocationDetailSheetProps) {
  if (!region) return null;

  const scoreValue = score ? Number(score.score) : null;
  const activeViolations = violations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active);
  const isCompliant = activeViolations.length === 0 && (scoreValue === null || scoreValue >= 60);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Fair';
    return 'Poor';
  };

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

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl">{region.name}</SheetTitle>
          <SheetDescription>
            Water quality details and compliance status
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Compliance Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                {isCompliant ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    Compliant
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    Non-Compliant
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {isCompliant
                  ? 'This water system meets all federal and state safety standards.'
                  : 'This water system has active violations that need to be addressed.'}
              </p>
            </CardContent>
          </Card>

          {/* Water Quality Score */}
          {scoreValue !== null ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Droplet className="w-5 h-5 text-primary" />
                  Water Quality Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-4xl font-bold ${getScoreColor(scoreValue)}`}>
                    {scoreValue}
                  </span>
                  <span className="text-muted-foreground">/ 100</span>
                  <Badge variant="secondary" className="ml-2">
                    {getScoreLabel(scoreValue)}
                  </Badge>
                </div>
                {score && (
                  <p className="text-xs text-muted-foreground">
                    Last measured: {new Date(Number(score.lastMeasured) / 1000000).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-5 h-5 text-muted-foreground" />
                  Water Quality Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  No water quality score available for this region yet. Measurements are typically updated regularly.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Population Affected */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Population Served
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">
                {Number(region.population).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                residents rely on this water system
              </p>
            </CardContent>
          </Card>

          {/* Violations */}
          {violations.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Violations ({violations.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {violations.map((violation) => (
                    <div key={Number(violation.id)} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-medium text-sm">
                          {formatViolationType(violation.vtype)}
                        </span>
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
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        Reported: {new Date(Number(violation.reported) / 1000000).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  No Violations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This region currently has no reported violations. Water quality is being monitored regularly.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Source Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Source Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Region:</span>
                <span className="ml-2 font-medium">{region.name}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Coordinates:</span>
                <span className="ml-2 font-mono text-xs">
                  {region.coordinates.lat.toFixed(4)}, {region.coordinates.long.toFixed(4)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
