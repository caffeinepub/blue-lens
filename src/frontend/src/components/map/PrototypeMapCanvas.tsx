import { useEffect, useRef } from 'react';
import type { Region, WaterQualityScore, Violation } from '@/backend';
import { Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface PrototypeMapCanvasProps {
  regions: Region[];
  scores: WaterQualityScore[];
  violations: Violation[];
  layers: {
    waterQuality: boolean;
    violations: boolean;
    compliance: boolean;
    waterSystems: boolean;
  };
  onRegionClick: (region: Region) => void;
}

export default function PrototypeMapCanvas({
  regions,
  scores,
  violations,
  layers,
  onRegionClick,
}: PrototypeMapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.fillStyle = 'oklch(0.96 0.01 210)';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw grid
    ctx.strokeStyle = 'oklch(0.90 0.01 210)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = (rect.width / 10) * i;
      const y = (rect.height / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    // Normalize coordinates to canvas
    const normalizeCoords = (lat: number, long: number) => {
      const x = ((long + 180) / 360) * rect.width;
      const y = ((90 - lat) / 180) * rect.height;
      return { x, y };
    };

    // Draw regions
    regions.forEach((region) => {
      const { x, y } = normalizeCoords(region.coordinates.lat, region.coordinates.long);
      
      const score = scores.find(s => Number(s.regionId) === Number(region.id));
      const regionViolations = violations.filter(v => Number(v.regionId) === Number(region.id));
      const hasActiveViolations = regionViolations.some(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active || v.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation);

      // Determine color based on layers and data
      let fillColor = 'oklch(0.65 0.16 200)'; // Default blue
      
      if (layers.violations && hasActiveViolations) {
        fillColor = 'oklch(0.55 0.22 25)'; // Red for violations
      } else if (layers.waterQuality && score) {
        const scoreValue = Number(score.score);
        if (scoreValue >= 80) {
          fillColor = 'oklch(0.65 0.14 150)'; // Green
        } else if (scoreValue >= 60) {
          fillColor = 'oklch(0.75 0.15 80)'; // Yellow
        } else {
          fillColor = 'oklch(0.55 0.22 25)'; // Red
        }
      }

      // Draw marker
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = 'oklch(1 0 0)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw label if water systems layer is on
      if (layers.waterSystems) {
        ctx.fillStyle = 'oklch(0.20 0.02 220)';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(region.name, x, y + 20);
      }
    });
  }, [regions, scores, violations, layers]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normalizeCoords = (lat: number, long: number) => {
      const nx = ((long + 180) / 360) * rect.width;
      const ny = ((90 - lat) / 180) * rect.height;
      return { x: nx, y: ny };
    };

    // Find clicked region
    for (const region of regions) {
      const { x: rx, y: ry } = normalizeCoords(region.coordinates.lat, region.coordinates.long);
      const distance = Math.sqrt((x - rx) ** 2 + (y - ry) ** 2);
      
      if (distance <= 10) {
        onRegionClick(region);
        break;
      }
    }
  };

  return (
    <div className="relative w-full bg-muted/30 rounded-lg overflow-hidden border">
      <canvas
        ref={canvasRef}
        className="w-full h-[500px] cursor-pointer"
        onClick={handleClick}
      />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur rounded-lg p-3 shadow-lg border text-sm">
        <div className="font-semibold mb-2">Legend</div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'oklch(0.65 0.14 150)' }} />
            <span>Good Quality (80+)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'oklch(0.75 0.15 80)' }} />
            <span>Fair Quality (60-79)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'oklch(0.55 0.22 25)' }} />
            <span>Poor Quality / Violations</span>
          </div>
        </div>
      </div>
    </div>
  );
}
