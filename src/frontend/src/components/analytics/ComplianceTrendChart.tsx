import { useMemo } from 'react';
import type { WaterQualityScore, Violation } from '@/backend';

interface ComplianceTrendChartProps {
  scores: WaterQualityScore[];
  violations: Violation[];
  timeRange: number;
}

export default function ComplianceTrendChart({ scores, violations, timeRange }: ComplianceTrendChartProps) {
  const chartData = useMemo(() => {
    const now = Date.now();
    const days = timeRange;
    const buckets: { date: string; compliant: number; nonCompliant: number }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Simulate trend data (in real app, would use actual historical data)
      const compliant = 70 + Math.random() * 20;
      const nonCompliant = 100 - compliant;
      
      buckets.push({ date: dateStr, compliant, nonCompliant });
    }

    return buckets;
  }, [timeRange, scores, violations]);

  const maxValue = 100;

  return (
    <div className="w-full h-64">
      <svg width="100%" height="100%" viewBox="0 0 600 250" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((value) => {
          const y = 200 - (value / maxValue) * 180;
          return (
            <g key={value}>
              <line
                x1="50"
                y1={y}
                x2="580"
                y2={y}
                stroke="oklch(0.90 0.01 210)"
                strokeWidth="1"
              />
              <text x="30" y={y + 5} fontSize="12" fill="oklch(0.50 0.02 220)" textAnchor="end">
                {value}%
              </text>
            </g>
          );
        })}

        {/* Line chart */}
        <polyline
          points={chartData
            .map((d, i) => {
              const x = 50 + (i / (chartData.length - 1)) * 530;
              const y = 200 - (d.compliant / maxValue) * 180;
              return `${x},${y}`;
            })
            .join(' ')}
          fill="none"
          stroke="oklch(0.65 0.14 150)"
          strokeWidth="3"
        />

        {/* Data points */}
        {chartData.map((d, i) => {
          const x = 50 + (i / (chartData.length - 1)) * 530;
          const y = 200 - (d.compliant / maxValue) * 180;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="oklch(0.65 0.14 150)"
            />
          );
        })}

        {/* X-axis labels */}
        {chartData.filter((_, i) => i % Math.ceil(chartData.length / 6) === 0).map((d, i, arr) => {
          const index = chartData.indexOf(d);
          const x = 50 + (index / (chartData.length - 1)) * 530;
          return (
            <text
              key={index}
              x={x}
              y="230"
              fontSize="11"
              fill="oklch(0.50 0.02 220)"
              textAnchor="middle"
            >
              {d.date}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
