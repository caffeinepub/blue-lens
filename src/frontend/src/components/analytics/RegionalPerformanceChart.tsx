import { useMemo } from 'react';
import type { Region, WaterQualityScore, Violation } from '@/backend';
import { Variant_Active_PendingInvestigation_Resolved } from '@/backend';

interface RegionalPerformanceChartProps {
  regions: Region[];
  scores: WaterQualityScore[];
  violations: Violation[];
  selectedRegion: string;
}

export default function RegionalPerformanceChart({
  regions,
  scores,
  violations,
  selectedRegion,
}: RegionalPerformanceChartProps) {
  const chartData = useMemo(() => {
    let filteredRegions = regions;
    
    if (selectedRegion !== 'all') {
      filteredRegions = regions.filter(r => Number(r.id).toString() === selectedRegion);
    }

    return filteredRegions.slice(0, 8).map((region) => {
      const score = scores.find(s => Number(s.regionId) === Number(region.id));
      const regionViolations = violations.filter(v => Number(v.regionId) === Number(region.id));
      const hasActiveViolations = regionViolations.some(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active || v.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation);
      
      const qualityScore = score ? Number(score.score) : 50;
      const complianceScore = hasActiveViolations ? Math.max(qualityScore - 30, 0) : qualityScore;
      
      return {
        name: region.name.length > 12 ? region.name.substring(0, 12) + '...' : region.name,
        score: complianceScore,
      };
    });
  }, [regions, scores, violations, selectedRegion]);

  const maxValue = 100;

  return (
    <div className="w-full h-64">
      <svg width="100%" height="100%" viewBox="0 0 600 250" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((value) => {
          const y = 200 - (value / maxValue) * 180;
          return (
            <line
              key={value}
              x1="50"
              y1={y}
              x2="580"
              y2={y}
              stroke="oklch(0.90 0.01 210)"
              strokeWidth="1"
            />
          );
        })}

        {/* Bars */}
        {chartData.map((d, i) => {
          const barWidth = 500 / chartData.length - 10;
          const x = 60 + (i * 500) / chartData.length;
          const barHeight = (d.score / maxValue) * 180;
          const y = 200 - barHeight;
          
          const color = d.score >= 80
            ? 'oklch(0.65 0.14 150)'
            : d.score >= 60
            ? 'oklch(0.75 0.15 80)'
            : 'oklch(0.55 0.22 25)';

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx="4"
              />
              <text
                x={x + barWidth / 2}
                y={y - 5}
                fontSize="12"
                fill="oklch(0.20 0.02 220)"
                textAnchor="middle"
                fontWeight="600"
              >
                {d.score.toFixed(0)}
              </text>
              <text
                x={x + barWidth / 2}
                y="230"
                fontSize="11"
                fill="oklch(0.50 0.02 220)"
                textAnchor="middle"
              >
                {d.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
