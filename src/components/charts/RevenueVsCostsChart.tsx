import React, { useState, useRef } from 'react';
import { MonthlyRow } from '../../engine/types';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { PALETTE } from '../../theme/chartColors';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface RevenueVsCostsChartProps {
  rows: MonthlyRow[];
}

export const RevenueVsCostsChart: React.FC<RevenueVsCostsChartProps> = ({ rows }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxVal = Math.max(...rows.map((r) => Math.max(r.I, r.Q)), 10_000);
  const chartHeight = 240;
  const chartWidth = 580;
  const padding = { top: 24, right: 20, bottom: 32, left: 65 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight;

  const getX = (m: number) => padding.left + ((m - 1) / (rows.length - 1)) * usableWidth;
  const getY = (val: number) => padding.top + usableHeight - (Math.max(0, val) / maxVal) * usableHeight;

  // Build SVG path strings
  const revPath = rows.reduce((acc, r, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(r.M)} ${getY(r.I)}`, '');
  const costPath = rows.reduce((acc, r, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(r.M)} ${getY(r.Q)}`, '');

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((pct) => pct * maxVal);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const relativeX = (mouseX / rect.width) * chartWidth;
    setMousePos({ x: mouseX, y: e.clientY - rect.top });

    if (relativeX < padding.left || relativeX > chartWidth - padding.right) {
      setHoveredMonth(null);
      return;
    }

    const ratio = (relativeX - padding.left) / usableWidth;
    const m = Math.min(60, Math.max(1, Math.round(ratio * (rows.length - 1)) + 1));
    setHoveredMonth(m);
  };

  const activeRow = hoveredMonth !== null ? rows[hoveredMonth - 1] : null;
  const tooltipItems: TooltipItem[] = activeRow
    ? [
        {
          color: PALETTE.accent,
          label: 'Total Revenue',
          value: formatCurrency(activeRow.I, 2),
        },
        {
          color: PALETTE.ink,
          label: 'Total Costs',
          value: formatCurrency(activeRow.Q, 2),
        },
        {
          color: activeRow.R >= 0 ? PALETTE.ink : PALETTE.negative,
          label: 'Operating Profit',
          value: formatCurrency(activeRow.R, 2),
          secondary: activeRow.R >= 0 ? 'Profitable' : 'Deficit',
        },
      ]
    : [];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredMonth(null)}
      className="relative w-full rounded-2xl border border-subtle bg-surface p-5 shadow-xs transition-all"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-ink">
            Revenue vs Total Costs
          </h3>
          <p className="text-xs text-ink-muted">
            Monthly progression (Months 1 to 60)
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-accent rounded-full" />
            <span className="text-ink font-medium">Revenue (solid)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-b-2 border-dashed border-ink" />
            <span className="text-ink font-medium">Costs (dashed)</span>
          </div>
        </div>
      </div>

      <div className="relative h-[250px] w-full">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight + padding.top + padding.bottom}`}
          className="h-full w-full overflow-visible"
        >
          {/* Y Axis Grid & Ticks */}
          {yTicks.map((val, idx) => {
            const yPos = getY(val);
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={yPos}
                  x2={chartWidth - padding.right}
                  y2={yPos}
                  stroke={PALETTE.subtle}
                  strokeDasharray={idx === 0 ? '' : '3 3'}
                />
                <text
                  x={padding.left - 8}
                  y={yPos + 4}
                  textAnchor="end"
                  className="fill-ink-muted text-[10px] font-mono-numbers"
                >
                  {formatCompactCurrency(val)}
                </text>
              </g>
            );
          })}

          {/* Year Markers on X Axis */}
          {[12, 24, 36, 48, 60].map((m) => (
            <g key={m}>
              <line
                x1={getX(m)}
                y1={padding.top}
                x2={getX(m)}
                y2={padding.top + usableHeight}
                stroke={PALETTE.subtle}
                strokeDasharray="2 2"
              />
              <text
                x={getX(m)}
                y={padding.top + usableHeight + 18}
                textAnchor="middle"
                className="fill-ink-muted text-[11px] font-sans font-medium"
              >
                M{m} (Y{m / 12})
              </text>
            </g>
          ))}

          {/* Costs Line: ink, dashed 2.2px */}
          <path
            d={costPath}
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth="2.2"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />

          {/* Revenue Line: accent, solid 2.4px */}
          <path
            d={revPath}
            fill="none"
            stroke={PALETTE.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Crosshair when hovering */}
          {activeRow && (
            <g>
              <line
                x1={getX(activeRow.M)}
                y1={padding.top}
                x2={getX(activeRow.M)}
                y2={padding.top + usableHeight}
                stroke={PALETTE.inkMuted}
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {/* Cost point */}
              <circle
                cx={getX(activeRow.M)}
                cy={getY(activeRow.Q)}
                r="4.5"
                fill={PALETTE.ink}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              {/* Revenue point */}
              <circle
                cx={getX(activeRow.M)}
                cy={getY(activeRow.I)}
                r="4.5"
                fill={PALETTE.accent}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {hoveredMonth !== null && activeRow && (
          <ChartTooltip
            title={`Month ${activeRow.M} (Year ${activeRow.year})`}
            subtitle="Monthly performance"
            items={tooltipItems}
            x={mousePos.x}
            y={mousePos.y}
            containerWidth={containerRef.current?.clientWidth || chartWidth}
          />
        )}
      </div>
    </div>
  );
};
