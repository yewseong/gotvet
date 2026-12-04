import React, { useState, useRef } from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { COST_CATEGORIES_META, PALETTE } from '../../theme/chartColors';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface CostBreakdownChartProps {
  years: AnnualSummary[];
}

export const CostBreakdownChart: React.FC<CostBreakdownChartProps> = ({ years }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxCost = Math.max(...years.map((y) => y.costs), 100_000);
  const chartHeight = 240;
  const padding = { top: 28, right: 20, bottom: 32, left: 60 };

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((pct) => pct * maxCost);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const activeYear = hoveredIndex !== null ? years[hoveredIndex] : null;
  const tooltipItems: TooltipItem[] = activeYear
    ? [
        ...COST_CATEGORIES_META.map((c) => ({
          color: c.color,
          label: c.label,
          value: formatCurrency(activeYear[c.key], 2),
        })),
        {
          color: PALETTE.ink,
          label: 'Total Annual Costs',
          value: formatCurrency(activeYear.costs, 2),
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
            Cost Breakdown
          </h3>
          <p className="text-xs text-ink-muted">
            Operating expenditure and build allocation (Y1 to Y5)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {COST_CATEGORIES_META.map((c) => (
            <div key={c.key} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c.color }} />
              <span className="text-ink-muted font-sans">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-[250px] w-full">
        <svg
          viewBox={`0 0 540 ${chartHeight + padding.top + padding.bottom}`}
          className="h-full w-full overflow-visible"
        >
          {/* Y Axis Grid and Labels */}
          {yTicks.map((val, idx) => {
            const yPos = padding.top + chartHeight - (val / maxCost) * chartHeight;
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={yPos}
                  x2={540 - padding.right}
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

          {/* Stacked Bars */}
          {years.map((yr, idx) => {
            const totalWidth = 540 - padding.left - padding.right;
            const slotWidth = totalWidth / 5;
            const barWidth = 42;
            const x = padding.left + idx * slotWidth + (slotWidth - barWidth) / 2;

            let currentBottom = padding.top + chartHeight;

            return (
              <g
                key={yr.year}
                className="cursor-pointer transition-opacity"
                onMouseEnter={() => setHoveredIndex(idx)}
              >
                {/* Hover highlight background */}
                {hoveredIndex === idx && (
                  <rect
                    x={x - 6}
                    y={padding.top}
                    width={barWidth + 12}
                    height={chartHeight}
                    fill={PALETTE.subtle}
                    opacity="0.5"
                    rx="8"
                  />
                )}

                {/* Categories stacked with 1px white separation */}
                {COST_CATEGORIES_META.map((cat, cIdx) => {
                  const val = yr[cat.key];
                  const segHeight = (val / maxCost) * chartHeight;
                  const y = currentBottom - segHeight;
                  currentBottom = y;

                  return (
                    <rect
                      key={cat.key}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={Math.max(0, segHeight)}
                      fill={cat.color}
                      stroke="#FFFFFF"
                      strokeWidth="1"
                      className="transition-all duration-200"
                      opacity={hoveredIndex === null || hoveredIndex === idx ? 1 : 0.8}
                      rx={cIdx === COST_CATEGORIES_META.length - 1 ? 4 : 0}
                    />
                  );
                })}

                {/* Total label above bar in ink */}
                <text
                  x={x + barWidth / 2}
                  y={padding.top + chartHeight - (yr.costs / maxCost) * chartHeight - 8}
                  textAnchor="middle"
                  className="fill-ink text-[11px] font-mono-numbers font-semibold"
                >
                  {formatCompactCurrency(yr.costs)}
                </text>

                {/* X Axis Label */}
                <text
                  x={x + barWidth / 2}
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
        </svg>

        {hoveredIndex !== null && activeYear && (
          <ChartTooltip
            title={`Year ${activeYear.year} Cost Breakdown`}
            subtitle="Annual cost categories"
            items={tooltipItems}
            x={mousePos.x}
            y={mousePos.y}
            containerWidth={containerRef.current?.clientWidth || 540}
          />
        )}
      </div>
    </div>
  );
};
