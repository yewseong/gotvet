import React, { useState, useRef } from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface RevenueByStreamChartProps {
  years: AnnualSummary[];
}

export const RevenueByStreamChart: React.FC<RevenueByStreamChartProps> = ({ years }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxRevenue = Math.max(...years.map((y) => y.revenue), 100_000);
  const chartHeight = 240;
  const padding = { top: 28, right: 20, bottom: 32, left: 60 };

  const streams = [
    { key: 'baseFee', label: 'Base Fee (5%)', color: '#0071e3' },
    { key: 'upliftFee', label: 'Uplift Fee (15%)', color: '#af52de' },
    { key: 'centreFees', label: 'Centre Fees', color: '#30b0c7' },
    { key: 'placementFees', label: 'Placement Fees', color: '#34c759' },
    { key: 'reactivationFees', label: 'Reactivation Fees', color: '#ff9500' },
  ] as const;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((pct) => pct * maxRevenue);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const activeYear = hoveredIndex !== null ? years[hoveredIndex] : null;
  const tooltipItems: TooltipItem[] = activeYear
    ? [
        ...streams.map((s) => ({
          color: s.color,
          label: s.label,
          value: formatCurrency(activeYear[s.key], 2),
        })),
        {
          color: '#1d1d1f',
          label: 'Total Revenue',
          value: formatCurrency(activeYear.revenue, 2),
        },
      ]
    : [];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative w-full rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#1c1c1e] transition-all"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            Revenue by Stream
          </h3>
          <p className="text-xs text-[#86868b]">
            Annual revenue breakdown across 5 streams (Y1 to Y5)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {streams.map((s) => (
            <div key={s.key} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-[#86868b] dark:text-slate-300 font-sans">{s.label}</span>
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
            const yPos = padding.top + chartHeight - (val / maxRevenue) * chartHeight;
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={yPos}
                  x2={540 - padding.right}
                  y2={yPos}
                  stroke="currentColor"
                  className="text-black/[0.04] dark:text-white/[0.06]"
                  strokeDasharray={idx === 0 ? '' : '3 3'}
                />
                <text
                  x={padding.left - 8}
                  y={yPos + 4}
                  textAnchor="end"
                  className="fill-[#86868b] text-[10px] font-mono-numbers"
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
                    fill="currentColor"
                    className="text-black/[0.03] dark:text-white/[0.05]"
                    rx="8"
                  />
                )}

                {/* Stream Segments */}
                {streams.map((stream, sIdx) => {
                  const val = yr[stream.key];
                  const segHeight = (val / maxRevenue) * chartHeight;
                  const y = currentBottom - segHeight;
                  currentBottom = y;

                  return (
                    <rect
                      key={stream.key}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={Math.max(0, segHeight)}
                      fill={stream.color}
                      className="transition-all duration-200"
                      opacity={hoveredIndex === null || hoveredIndex === idx ? 1 : 0.75}
                      rx={sIdx === streams.length - 1 ? 5 : 0}
                    />
                  );
                })}

                {/* Total label above bar */}
                <text
                  x={x + barWidth / 2}
                  y={padding.top + chartHeight - (yr.revenue / maxRevenue) * chartHeight - 8}
                  textAnchor="middle"
                  className="fill-[#1d1d1f] dark:fill-[#f5f5f7] text-[11px] font-mono-numbers font-medium"
                >
                  {formatCompactCurrency(yr.revenue)}
                </text>

                {/* X Axis Label */}
                <text
                  x={x + barWidth / 2}
                  y={padding.top + chartHeight + 20}
                  textAnchor="middle"
                  className={`text-xs font-sans transition-colors ${
                    hoveredIndex === idx
                      ? 'fill-[#0071e3] font-semibold'
                      : 'fill-[#86868b]'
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
            title={`Year ${activeYear.year} Revenue`}
            subtitle="Annual projection breakdown"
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
