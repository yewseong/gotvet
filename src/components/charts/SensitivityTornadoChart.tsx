import React, { useState } from 'react';
import { SensitivityItem } from '../../engine/sensitivity';
import { formatCompactCurrency, formatCurrency } from '../../utils/urlState';
import { PALETTE } from '../../theme/chartColors';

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
    <div className="relative w-full rounded-2xl border border-subtle bg-surface p-5 shadow-xs transition-all">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-ink">
            Sensitivity Analysis (Tornado)
          </h3>
          <p className="text-xs text-ink-muted">
            Impact on 5-year operating profit when each key driver shifts ±20%
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-negative/80" />
            <span className="text-ink font-medium">Downside (-20%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
            <span className="text-ink font-medium">Upside (+20%)</span>
          </div>
          <div className="text-ink-muted font-mono-numbers">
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
                isHovered ? 'bg-subtle/30' : ''
              }`}
              onMouseEnter={() => setHoveredId(it.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-ink">{it.name}</span>
                <span className="font-mono-numbers text-ink-muted">
                  Swing: {formatCompactCurrency(it.swing)}
                </span>
              </div>

              {/* Bar visualization */}
              <div className="relative flex h-6 w-full items-center bg-subtle/50 rounded-full overflow-hidden">
                {/* Center line (0 impact) */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-subtle z-10" />

                {/* Left side bar (Negative impact on profit: downside at 80% opacity) */}
                <div className="absolute right-1/2 flex items-center justify-end h-full">
                  <div
                    style={{ width: `${leftPct}%`, backgroundColor: 'rgba(180, 35, 24, 0.8)' }}
                    className="h-4 rounded-l-full transition-all duration-200 flex items-center justify-start px-2"
                  >
                    {leftPct > 14 && (
                      <span className="text-[10px] font-mono-numbers text-white font-medium">
                        {formatCompactCurrency(minD)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right side bar (Positive impact on profit: accent) */}
                <div className="absolute left-1/2 flex items-center justify-start h-full">
                  <div
                    style={{ width: `${rightPct}%`, backgroundColor: PALETTE.accent }}
                    className="h-4 rounded-r-full transition-all duration-200 flex items-center justify-end px-2"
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
                <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl bg-surface border border-subtle p-2.5 text-[11px] shadow-xs">
                  <div>
                    <span className="text-ink-muted block">Low (-20%):</span>
                    <span className="font-medium text-ink">
                      {it.lowValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-negative font-semibold mt-0.5">
                      {it.lowDelta >= 0 ? '+' : ''}
                      {formatCurrency(it.lowDelta, 0)}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-ink-muted block">Baseline Value:</span>
                    <span className="font-medium text-ink">
                      {it.baseValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-ink-muted mt-0.5">
                      {formatCurrency(baseProfit, 0)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-ink-muted block">High (+20%):</span>
                    <span className="font-medium text-ink">
                      {it.highValueLabel}
                    </span>
                    <span className="block font-mono-numbers text-ink font-semibold mt-0.5">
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
