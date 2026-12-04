import React, { useState, useRef } from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatNumber } from '../../utils/urlState';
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
          color: '#0071e3',
          label: 'Active Centres (YE)',
          value: `${formatNumber(activeYear.centres)} centres`,
        },
        {
          color: '#af52de',
          label: 'Borrowers in Repayment (YE)',
          value: `${formatNumber(activeYear.borrowers)} borrowers`,
        },
        {
          color: '#34c759',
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
      className="relative w-full rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#1c1c1e] transition-all"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            Network Scale & Borrowers Ramp
          </h3>
          <p className="text-xs text-[#86868b]">
            Active TVET centres (bars) vs active paying borrowers (line)
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0071e3]" />
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Centres (left)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#af52de] rounded-full" />
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Borrowers (right)</span>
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
                  stroke="currentColor"
                  className="text-black/[0.04] dark:text-white/[0.06]"
                  strokeDasharray={idx === 0 ? '' : '3 3'}
                />
                <text
                  x={padding.left - 8}
                  y={yPos + 4}
                  textAnchor="end"
                  className="fill-[#0071e3] text-[10px] font-mono-numbers font-medium"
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
                className="fill-[#af52de] text-[10px] font-mono-numbers font-medium"
              >
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            );
          })}

          {/* Centres Bars */}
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
                  fill="#0071e3"
                  opacity={hoveredIndex === null || hoveredIndex === idx ? 0.9 : 0.4}
                  rx="6"
                  className="transition-all duration-200"
                />

                <text
                  x={x + 18}
                  y={y - 8}
                  textAnchor="middle"
                  className="fill-[#0071e3] text-[11px] font-mono-numbers font-semibold"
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
                      ? 'fill-[#0071e3] font-semibold'
                      : 'fill-[#86868b]'
                  }`}
                >
                  Year {yr.year}
                </text>
              </g>
            );
          })}

          {/* Borrowers Line and Nodes */}
          <path d={linePath} fill="none" stroke="#af52de" strokeWidth="2.5" strokeLinecap="round" />
          {linePoints.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={hoveredIndex === idx ? '6' : '4'}
              fill="#af52de"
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
