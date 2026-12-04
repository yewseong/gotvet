import React, { useState, useRef } from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatNumber } from '../../utils/urlState';
import { PALETTE } from '../../theme/chartColors';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface GrowthDriversChartProps {
  years: AnnualSummary[];
}

export const GrowthDriversChart: React.FC<GrowthDriversChartProps> = ({ years }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxCentres = Math.max(...years.map((y) => y.centres), 10);
  const maxBorrowers = Math.max(...years.map((y) => y.borrowers), 100);

  const chartHeight = 240;
  const padding = { top: 28, right: 65, bottom: 32, left: 55 };
  const totalWidth = 540;
  const usableWidth = totalWidth - padding.left - padding.right;

  const yTicksCentres = [0, 0.25, 0.5, 0.75, 1].map((pct) => Math.round(pct * maxCentres));
  const yTicksBorrowers = [0, 0.25, 0.5, 0.75, 1].map((pct) => Math.round(pct * maxBorrowers));

  const getBarX = (idx: number) => {
    const slot = usableWidth / 5;
    return padding.left + idx * slot + (slot - 36) / 2;
  };

  const getLineX = (idx: number) => {
    const slot = usableWidth / 5;
    return padding.left + idx * slot + slot / 2;
  };

  const getLineY = (borrowers: number) => {
    return padding.top + chartHeight - (borrowers / maxBorrowers) * chartHeight;
  };

  const linePoints = years.map((y, i) => ({
    x: getLineX(i),
    y: getLineY(y.borrowers),
  }));

  const linePath = linePoints.reduce(
    (acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`,
    ''
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const activeYear = hoveredIndex !== null ? years[hoveredIndex] : null;
  const tooltipItems: TooltipItem[] = activeYear
    ? [
        {
          color: PALETTE.accent,
          label: 'Active Centres (YE)',
          value: `${formatNumber(activeYear.centres)} centres`,
        },
        {
          color: PALETTE.ink,
          label: 'Borrowers in Repayment (YE)',
          value: `${formatNumber(activeYear.borrowers)} borrowers`,
        },
        {
          color: PALETTE.chart2,
          label: 'Students Enrolled in Year',
          value: `${formatNumber(activeYear.students)} students`,
        },
      ]
    : [];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative w-full rounded-2xl border border-subtle bg-surface p-5 shadow-xs transition-all"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-ink">
            Network Scale & Borrowers Ramp
          </h3>
          <p className="text-xs text-ink-muted">
            Active TVET centres (bars) vs active paying borrowers (line)
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-subtle border border-accent" />
            <span className="text-ink font-medium">Centres (left)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-ink rounded-full" />
            <span className="text-ink font-medium">Borrowers (right)</span>
          </div>
        </div>
      </div>

      <div className="relative h-[250px] w-full">
        <svg
          viewBox={`0 0 ${totalWidth} ${chartHeight + padding.top + padding.bottom}`}
          className="h-full w-full overflow-visible"
        >
          {/* Y Axis Left Grid & Labels (Centres) */}
          {yTicksCentres.map((val, idx) => {
            const yPos = padding.top + chartHeight - (val / maxCentres) * chartHeight;
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={yPos}
                  x2={totalWidth - padding.right}
                  y2={yPos}
                  stroke={PALETTE.subtle}
                  strokeDasharray={idx === 0 ? '' : '3 3'}
                />
                <text
                  x={padding.left - 8}
                  y={yPos + 4}
                  textAnchor="end"
                  className="fill-ink text-[10px] font-mono-numbers font-medium"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Y Axis Right Labels (Borrowers) */}
          {yTicksBorrowers.map((val, idx) => {
            const yPos = padding.top + chartHeight - (val / maxBorrowers) * chartHeight;
            return (
              <text
                key={idx}
                x={totalWidth - padding.right + 8}
                y={yPos + 4}
                textAnchor="start"
                className="fill-ink-muted text-[10px] font-mono-numbers font-medium"
              >
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            );
          })}

          {/* Centres Bars: subtle fill with accent outline */}
          {years.map((yr, idx) => {
            const x = getBarX(idx);
            const barHeight = (yr.centres / maxCentres) * chartHeight;
            const y = padding.top + chartHeight - barHeight;

            return (
              <g
                key={yr.year}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
              >
                <rect
                  x={x}
                  y={y}
                  width={36}
                  height={barHeight}
                  fill={PALETTE.subtle}
                  stroke={PALETTE.accent}
                  strokeWidth="1.5"
                  opacity={hoveredIndex === null || hoveredIndex === idx ? 1 : 0.6}
                  rx="6"
                  className="transition-all duration-200"
                />

                <text
                  x={x + 18}
                  y={y - 8}
                  textAnchor="middle"
                  className="fill-ink text-[11px] font-mono-numbers font-semibold"
                >
                  {yr.centres}
                </text>

                {/* X Axis Label */}
                <text
                  x={x + 18}
                  y={padding.top + chartHeight + 20}
                  textAnchor="middle"
                  className={`text-xs font-sans transition-colors ${
                    hoveredIndex === idx
                      ? 'fill-accent font-semibold'
                      : 'fill-ink-muted'
                  }`}
                >
                  Year {yr.year}
                </text>
              </g>
            );
          })}

          {/* Borrowers Line and Nodes: ink */}
          <path d={linePath} fill="none" stroke={PALETTE.ink} strokeWidth="2.5" strokeLinecap="round" />
          {linePoints.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={hoveredIndex === idx ? '6' : '4'}
              fill={PALETTE.ink}
              stroke="#FFFFFF"
              strokeWidth="2"
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHoveredIndex(idx)}
            />
          ))}
        </svg>

        {hoveredIndex !== null && activeYear && (
          <ChartTooltip
            title={`Year ${activeYear.year} Growth Drivers`}
            subtitle="Centres & Borrowers scale"
            items={tooltipItems}
            x={mousePos.x}
            y={mousePos.y}
            containerWidth={containerRef.current?.clientWidth || totalWidth}
          />
        )}
      </div>
    </div>
  );
};
