import React, { useState } from 'react';
import { SensitivityItem } from '../../engine/sensitivity';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';

interface SensitivityTornadoChartProps {
  items: SensitivityItem[];
  baseProfit: number;
}

export const SensitivityTornadoChart: React.FC<SensitivityTornadoChartProps> = ({
  items,
  baseProfit,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const maxAbsDelta = Math.max(
    ...items.map((it) => Math.max(Math.abs(it.lowDelta), Math.abs(it.highDelta))),
    100_000
  );

  return (
    <div className="relative w-full rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e] transition-all">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            Sensitivity Analysis (Tornado)
          </h3>
          <p className="text-xs text-[#86868b]">
            Impact on 5-year operating profit when each key driver shifts ±20%
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff3b30]" />
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">-20% Variation</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#34c759]" />
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">+20% Variation</span>
          </div>
          <div className="text-[#86868b] font-mono-numbers">
            Base: {formatCurrency(baseProfit, 0)}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((it) => {
          const isHovered = hoveredId === it.id;
          const minD = Math.min(it.lowDelta, it.highDelta);
          const maxD = Math.max(it.lowDelta, it.highDelta);

          const leftPct = (Math.abs(Math.min(0, minD)) / maxAbsDelta) * 45;
          const rightPct = (Math.max(0, maxD) / maxAbsDelta) * 45;

          return (
            <div
              key={it.id}
              className={`rounded-xl p-2.5 transition-all duration-150 ${
                isHovered ? 'bg-black/[0.03] dark:bg-white/[0.04]' : ''
              }`}
              onMouseEnter={() => setHoveredId(it.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">{it.name}</span>
                <span className="font-mono-numbers text-[#86868b]">
                  Swing: {formatCompactCurrency(it.swing)}
                </span>
              </div>

              {/* Bar visualization */}
              <div className="relative flex h-6 w-full items-center bg-black/[0.04] dark:bg-white/[0.06] rounded-full overflow-hidden">
                {/* Center line (0 impact) */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#86868b]/40 z-10" />

                {/* Left side bar (Negative impact on profit) */}
                <div className="absolute right-1/2 flex items-center justify-end h-full">
                  <div
                    style={{ width: `${leftPct}%` }}
                    className="h-4 bg-[#ff3b30] rounded-l-full transition-all duration-200 flex items-center justify-start px-2"
                  >
                    {leftPct > 14 && (
                      <span className="text-[10px] font-mono-numbers text-white font-medium">
                        {formatCompactCurrency(minD)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right side bar (Positive impact on profit) */}
                <div className="absolute left-1/2 flex items-center justify-start h-full">
                  <div
                    style={{ width: `${rightPct}%` }}
                    className="h-4 bg-[#34c759] rounded-r-full transition-all duration-200 flex items-center justify-end px-2"
                  >
                    {rightPct > 14 && (
                      <span className="text-[10px] font-mono-numbers text-white font-medium">
                        +{formatCompactCurrency(maxD)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Hover detail box */}
              {isHovered && (
                <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl bg-white dark:bg-[#2c2c2e] border border-black/[0.06] dark:border-white/[0.1] p-2.5 text-[11px] shadow-sm">
                  <div>
                    <span className="text-[#86868b] block">Low (-20%):</span>
                    <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {it.lowValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-[#ff3b30] font-semibold mt-0.5">
                      {it.lowDelta >= 0 ? '+' : ''}
                      {formatCurrency(it.lowDelta, 0)}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-[#86868b] block">Baseline Value:</span>
                    <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {it.baseValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-[#86868b] mt-0.5">
                      {formatCurrency(baseProfit, 0)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#86868b] block">High (+20%):</span>
                    <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {it.highValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-[#34c759] font-semibold mt-0.5">
                      {it.highDelta >= 0 ? '+' : ''}
                      {formatCurrency(it.highDelta, 0)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
