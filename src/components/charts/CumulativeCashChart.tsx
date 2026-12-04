import React, { useState, useRef } from 'react';
import { MonthlyRow, SimulationKPIs } from '../../engine/types';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { ChartTooltip, TooltipItem } from './ChartTooltip';

interface CumulativeCashChartProps {
  rows: MonthlyRow[];
  kpis: SimulationKPIs;
}

export const CumulativeCashChart: React.FC<CumulativeCashChartProps> = ({ rows, kpis }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxVal = Math.max(...rows.map((r) => r.U), 100_000);
  const minVal = Math.min(...rows.map((r) => r.U), 0);
  const range = maxVal - minVal;

  const chartHeight = 240;
  const chartWidth = 580;
  const padding = { top: 28, right: 20, bottom: 32, left: 65 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight;

  const getX = (m: number) => padding.left + ((m - 1) / (rows.length - 1)) * usableWidth;
  const getY = (val: number) =>
    padding.top + usableHeight - ((val - minVal) / (range || 1)) * usableHeight;

  const yZero = getY(0);

  // Line path
  const cashPath = rows.reduce(
    (acc, r, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(r.M)} ${getY(r.U)}`,
    ''
  );

  // Area under 0 (negative cash deficit)
  const negativeAreaPoints = rows.map((r) => ({
    x: getX(r.M),
    y: Math.max(yZero, getY(r.U)),
  }));
  const negativeAreaPath = `M ${getX(1)} ${yZero} ${negativeAreaPoints
    .map((p) => `L ${p.x} ${p.y}`)
    .join(' ')} L ${getX(rows.length)} ${yZero} Z`;

  // Ticks
  const ticksCount = 5;
  const yTicks = Array.from({ length: ticksCount + 1 }, (_, i) => minVal + (i / ticksCount) * range);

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
  const lowestRow = rows[kpis.monthOfLowestCash - 1];

  const tooltipItems: TooltipItem[] = activeRow
    ? [
        {
          color: activeRow.U >= 0 ? '#0071e3' : '#ff3b30',
          label: 'Cumulative Cash',
          value: formatCurrency(activeRow.U, 2),
          secondary: activeRow.U < 0 ? 'Deficit' : 'Surplus',
        },
        {
          color: '#34c759',
          label: 'Cash Received (S)',
          value: formatCurrency(activeRow.S, 2),
        },
        {
          color: '#ff3b30',
          label: 'Cash Outflow (Q)',
          value: formatCurrency(activeRow.Q, 2),
        },
        {
          color: activeRow.T >= 0 ? '#34c759' : '#ff3b30',
          label: 'Net Monthly Flow (T)',
          value: formatCurrency(activeRow.T, 2),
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
            Cumulative Cash & Funding Trajectory
          </h3>
          <p className="text-xs text-[#86868b]">
            60-month cash reserves with lowest point funding marker
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#0071e3] rounded-full" />
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">Cumulative Cash</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff3b30]/30 border border-[#ff3b30]" />
            <span className="text-[#86868b]">Funding Deficit Zone</span>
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
                  stroke="currentColor"
                  className="text-black/[0.04] dark:text-white/[0.06]"
                  strokeDasharray={Math.abs(val) < 1 ? '' : '3 3'}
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

          {/* Zero baseline */}
          <line
            x1={padding.left}
            y1={yZero}
            x2={chartWidth - padding.right}
            y2={yZero}
            stroke="#86868b"
            strokeWidth="1"
            strokeDasharray="4 2"
          />

          {/* Shaded area below 0 */}
          {minVal < 0 && <path d={negativeAreaPath} fill="rgba(255, 59, 48, 0.08)" />}

          {/* Year Markers on X Axis */}
          {[12, 24, 36, 48, 60].map((m) => (
            <g key={m}>
              <line
                x1={getX(m)}
                y1={padding.top}
                x2={getX(m)}
                y2={padding.top + usableHeight}
                stroke="currentColor"
                className="text-black/[0.04] dark:text-white/[0.06]"
                strokeDasharray="2 2"
              />
              <text
                x={getX(m)}
                y={padding.top + usableHeight + 18}
                textAnchor="middle"
                className="fill-[#86868b] text-[11px] font-sans font-medium"
              >
                M{m} (Y{m / 12})
              </text>
            </g>
          ))}

          {/* Cash line */}
          <path d={cashPath} fill="none" stroke="#0071e3" strokeWidth="2.5" strokeLinecap="round" />

          {/* Lowest Point Callout Pill (Apple Badge Style) */}
          {lowestRow && (
            <g>
              <line
                x1={getX(lowestRow.M)}
                y1={yZero}
                x2={getX(lowestRow.M)}
                y2={getY(lowestRow.U)}
                stroke="#ff3b30"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <circle
                cx={getX(lowestRow.M)}
                cy={getY(lowestRow.U)}
                r="6"
                fill="#ff3b30"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />

              {/* Tag Callout */}
              <g
                transform={`translate(${Math.min(
                  chartWidth - 165,
                  Math.max(padding.left, getX(lowestRow.M) - 70)
                )}, ${Math.min(
                  chartHeight + padding.top - 20,
                  Math.max(padding.top + 10, getY(lowestRow.U) + (lowestRow.U < 0 ? -32 : 16))
                )})`}
              >
                <rect
                  x="0"
                  y="0"
                  width="140"
                  height="24"
                  rx="12"
                  fill="#ff3b30"
                  className="shadow-sm"
                />
                <text
                  x="70"
                  y="16"
                  textAnchor="middle"
                  className="fill-white text-[11px] font-medium font-mono-numbers"
                >
                  Trough: {formatCompactCurrency(lowestRow.U)} (M{lowestRow.M})
                </text>
              </g>
            </g>
          )}

          {/* Hover crosshair */}
          {activeRow && (
            <g>
              <line
                x1={getX(activeRow.M)}
                y1={padding.top}
                x2={getX(activeRow.M)}
                y2={padding.top + usableHeight}
                stroke="#86868b"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={getX(activeRow.M)}
                cy={getY(activeRow.U)}
                r="5"
                fill={activeRow.U >= 0 ? '#0071e3' : '#ff3b30'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {hoveredMonth !== null && activeRow && (
          <ChartTooltip
            title={`Month ${activeRow.M} (Year ${activeRow.year})`}
            subtitle="Cash position & flow"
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
