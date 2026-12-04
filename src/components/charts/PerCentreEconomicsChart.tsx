import React, { useState, useRef } from 'react';
import { PerCentreCurves, RevenueInputs } from '../../engine/types';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface PerCentreEconomicsChartProps {
  pc: PerCentreCurves;
  revenueInputs: RevenueInputs;
}

export const PerCentreEconomicsChart: React.FC<PerCentreEconomicsChartProps> = ({
  pc,
  revenueInputs,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const monthlyData = Array.from({ length: 60 }, (_, i) => {
    const t = i + 1;
    const collections = pc.collections[i];
    const baseFee = collections * revenueInputs.baseFeeRate;
    const uplift = pc.uplift[i];
    const centreFee =
      revenueInputs.centrePricing === 1
        ? revenueInputs.flatCentreFee
        : pc.students[i] * revenueInputs.perStudentFee;
    const placementFee = pc.graduates[i] * revenueInputs.placedShare * revenueInputs.placementFee;
    const totalPlatformRevenue = baseFee + uplift + centreFee + placementFee;
    const borrowers = pc.borrowers[i];

    return {
      t,
      collections,
      baseFee,
      uplift,
      centreFee,
      placementFee,
      totalPlatformRevenue,
      borrowers,
    };
  });

  const maxPlatformRev = Math.max(...monthlyData.map((d) => d.totalPlatformRevenue), 1000);
  const chartHeight = 220;
  const chartWidth = 580;
  const padding = { top: 24, right: 20, bottom: 32, left: 65 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight;

  const getX = (t: number) => padding.left + ((t - 1) / 59) * usableWidth;
  const getY = (val: number) => padding.top + usableHeight - (val / maxPlatformRev) * usableHeight;

  const revPath = monthlyData.reduce(
    (acc, d, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(d.t)} ${getY(d.totalPlatformRevenue)}`,
    ''
  );

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((pct) => pct * maxPlatformRev);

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
    const t = Math.min(60, Math.max(1, Math.round(ratio * 59) + 1));
    setHoveredMonth(t);
  };

  const active = hoveredMonth !== null ? monthlyData[hoveredMonth - 1] : null;
  const tooltipItems: TooltipItem[] = active
    ? [
        {
          color: '#0071e3',
          label: 'Platform Revenue',
          value: formatCurrency(active.totalPlatformRevenue, 2),
        },
        {
          color: '#0071e3',
          label: 'Base Collection Fee (5%)',
          value: formatCurrency(active.baseFee, 2),
        },
        {
          color: '#af52de',
          label: 'Uplift Fee (15%)',
          value: formatCurrency(active.uplift, 2),
        },
        {
          color: '#30b0c7',
          label: 'Centre Fee',
          value: formatCurrency(active.centreFee, 2),
        },
        {
          color: '#34c759',
          label: 'Placement Fee',
          value: formatCurrency(active.placementFee, 2),
        },
        {
          color: '#86868b',
          label: 'Borrowers in Repayment',
          value: `${Math.round(active.borrowers)} borrowers`,
        },
        {
          color: '#86868b',
          label: 'Gross Loan Repayments',
          value: formatCurrency(active.collections, 2),
        },
      ]
    : [];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredMonth(null)}
      className="relative w-full rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#1c1c1e] transition-all"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            Per-Centre Unit Economics Curve
          </h3>
          <p className="text-xs text-[#86868b]">
            Single TVET centre monthly revenue ramp over months since joining (t = 1..60)
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#86868b] font-sans">
          <span>Intakes every 6 months</span>
          <span>·</span>
          <span>Compounding cohort curve</span>
        </div>
      </div>

      <div className="relative h-[240px] w-full">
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

          {/* Time markers on X Axis */}
          {[1, 12, 24, 36, 48, 60].map((t) => (
            <g key={t}>
              <line
                x1={getX(t)}
                y1={padding.top}
                x2={getX(t)}
                y2={padding.top + usableHeight}
                stroke="currentColor"
                className="text-black/[0.04] dark:text-white/[0.06]"
                strokeDasharray="2 2"
              />
              <text
                x={getX(t)}
                y={padding.top + usableHeight + 18}
                textAnchor="middle"
                className="fill-[#86868b] text-[11px] font-sans font-medium"
              >
                t = {t}m
              </text>
            </g>
          ))}

          {/* Platform Revenue Line */}
          <path
            d={revPath}
            fill="none"
            stroke="#0071e3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Hover indicator */}
          {active && (
            <g>
              <line
                x1={getX(active.t)}
                y1={padding.top}
                x2={getX(active.t)}
                y2={padding.top + usableHeight}
                stroke="#86868b"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={getX(active.t)}
                cy={getY(active.totalPlatformRevenue)}
                r="5"
                fill="#0071e3"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {hoveredMonth !== null && active && (
          <ChartTooltip
            title={`Month ${active.t} Since Joining`}
            subtitle="Single centre economics"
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
