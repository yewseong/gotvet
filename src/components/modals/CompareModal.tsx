import React from 'react';
import { X } from 'lucide-react';
import { getPreset } from '../../engine/presets';
import { simulate } from '../../engine/engine';
import { SimulationInputs } from '../../engine/types';
import { PALETTE } from '../../theme/chartColors';
import {
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
  formatPercent,
} from '../../utils/urlState';

interface CompareModalProps {
  currentInputs: SimulationInputs;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ currentInputs, onClose }) => {
  const baseInputs = getPreset('Base');
  const conservativeInputs = getPreset('Conservative');
  const optimisticInputs = getPreset('Optimistic');

  const baseResult = simulate(baseInputs);
  const conservativeResult = simulate(conservativeInputs);
  const optimisticResult = simulate(optimisticInputs);
  const currentResult = simulate(currentInputs);

  const scenarios = [
    { name: 'Base Case', tag: 'Standard Plan', result: baseResult, color: PALETTE.chart1 },
    {
      name: 'Conservative',
      tag: 'Stress Test',
      result: conservativeResult,
      color: PALETTE.chart2,
    },
    { name: 'Optimistic', tag: 'High Growth', result: optimisticResult, color: PALETTE.chart3 },
    {
      name: 'Active Custom',
      tag: 'Current Lever State',
      result: currentResult,
      color: PALETTE.chart4,
    },
  ];

  const maxCash = Math.max(
    ...scenarios.flatMap((s) => s.result.rows.map((r) => r.U)),
    100_000
  );
  const minCash = Math.min(
    ...scenarios.flatMap((s) => s.result.rows.map((r) => r.U)),
    0
  );
  const range = maxCash - minCash;

  const chartHeight = 160;
  const chartWidth = 600;
  const padding = { top: 20, right: 20, bottom: 25, left: 60 };
  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight;

  const getX = (m: number) => padding.left + ((m - 1) / 59) * usableWidth;
  const getY = (val: number) =>
    padding.top + usableHeight - ((val - minCash) / (range || 1)) * usableHeight;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md">
      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col rounded-3xl bg-surface shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-subtle overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-subtle px-6 py-4 bg-surface">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-ink">
              Scenario Comparison Matrix
            </h2>
            <p className="text-xs text-ink-muted">
              Side-by-side evaluation of Base, Conservative, Optimistic, and active custom levers
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-ink-muted hover:bg-subtle/50 hover:text-ink transition-all active:scale-95 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Overlaid Cumulative Cash Trajectory */}
          <div className="rounded-2xl border border-subtle bg-subtle/30 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-ink">
                Comparative Cumulative Cash Trajectory (60 Months)
              </span>
              <div className="flex flex-wrap items-center gap-3 text-xs font-sans">
                {scenarios.map((sc) => (
                  <div key={sc.name} className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: sc.color }} />
                    <span className="text-ink font-medium">{sc.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-[180px] w-full">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight + padding.top + padding.bottom}`}
                className="h-full w-full"
              >
                {/* Zero line */}
                <line
                  x1={padding.left}
                  y1={getY(0)}
                  x2={chartWidth - padding.right}
                  y2={getY(0)}
                  stroke={PALETTE.inkMuted}
                  strokeDasharray="4 2"
                  strokeWidth="1"
                />

                {/* Lines */}
                {scenarios.map((sc, scIdx) => {
                  const path = sc.result.rows.reduce(
                    (acc, r, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(r.M)} ${getY(r.U)}`,
                    ''
                  );
                  return (
                    <path
                      key={sc.name}
                      d={path}
                      fill="none"
                      stroke={sc.color}
                      strokeWidth={scIdx === 3 ? '2.5' : '2'}
                      strokeDasharray={scIdx === 3 ? '4 2' : ''}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* X Axis year labels */}
                {[12, 24, 36, 48, 60].map((m) => (
                  <text
                    key={m}
                    x={getX(m)}
                    y={padding.top + usableHeight + 16}
                    textAnchor="middle"
                    className="fill-ink-muted text-[10px] font-sans"
                  >
                    Y{m / 12} (M{m})
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Side-by-side KPI cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {scenarios.map((sc) => {
              const k = sc.result.kpis;
              const isProfitNeg = k.total5YearProfit < 0;

              return (
                <div
                  key={sc.name}
                  className="rounded-2xl border border-subtle bg-surface p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-subtle/50">
                    <div>
                      <h4 className="text-sm font-semibold tracking-tight text-ink">
                        {sc.name}
                      </h4>
                      <span className="text-[10px] text-ink-muted">{sc.tag}</span>
                    </div>
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: sc.color }}
                    />
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div>
                      <span className="text-ink-muted text-[11px] block">5-Year Revenue:</span>
                      <span className="font-mono-numbers font-semibold text-ink text-sm">
                        {formatCompactCurrency(k.total5YearRevenue)}
                      </span>
                    </div>

                    <div>
                      <span className="text-ink-muted text-[11px] block">5-Year Profit:</span>
                      <span
                        className={`font-mono-numbers font-semibold text-sm ${
                          isProfitNeg ? 'text-negative' : 'text-ink'
                        }`}
                      >
                        {formatCompactCurrency(k.total5YearProfit)}
                      </span>
                    </div>

                    <div>
                      <span className="text-ink-muted text-[11px] block">Funding Needed:</span>
                      <span className="font-mono-numbers font-semibold text-ink">
                        {k.fundingNeeded <= 0 ? 'RM0' : formatCompactCurrency(k.fundingNeeded)}
                      </span>
                      <span className="text-[10px] text-ink-muted ml-1">
                        (M{k.monthOfLowestCash})
                      </span>
                    </div>

                    <div>
                      <span className="text-ink-muted text-[11px] block">First Profit:</span>
                      <span className="font-mono-numbers font-medium text-ink">
                        {k.firstProfitMonth ? `Month ${k.firstProfitMonth}` : 'Never'}
                      </span>
                    </div>

                    <div>
                      <span className="text-ink-muted text-[11px] block">Year 5 Margin:</span>
                      <span className="font-mono-numbers font-medium text-ink">
                        {formatPercent(k.year5OperatingMargin, 1)}
                      </span>
                    </div>

                    <div>
                      <span className="text-ink-muted text-[11px] block">Year 5 Scale:</span>
                      <span className="font-mono-numbers text-ink-muted">
                        {k.activeCentresY5} centres · {formatNumber(k.borrowersInRepaymentY5)} borrowers
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Annual comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-subtle">
            <table className="w-full text-xs text-left">
              <thead className="bg-subtle/60 text-ink">
                <tr className="border-b border-subtle">
                  <th className="py-3 px-3.5 font-semibold font-sans">Metric</th>
                  {scenarios.map((s) => (
                    <th key={s.name} className="py-3 px-3.5 text-right font-semibold font-sans">
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle/50 font-mono-numbers text-ink">
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">5-Year Revenue</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.total5YearRevenue, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">5-Year Total Costs</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.total5YearCosts, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">5-Year Operating Profit</td>
                  {scenarios.map((s) => (
                    <td
                      key={s.name}
                      className={`py-2.5 px-3.5 text-right font-bold ${
                        s.result.kpis.total5YearProfit >= 0 ? 'text-ink' : 'text-negative'
                      }`}
                    >
                      {formatCurrency(s.result.kpis.total5YearProfit, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Funding Needed</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right font-semibold">
                      {formatCurrency(s.result.kpis.fundingNeeded, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Month of Lowest Cash</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      Month {s.result.kpis.monthOfLowestCash}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">First Profitable Month</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {s.result.kpis.firstProfitMonth ? `Month ${s.result.kpis.firstProfitMonth}` : '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Year 5 Revenue</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.year5Revenue, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Year 5 Margin</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatPercent(s.result.kpis.year5OperatingMargin, 1)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Active Centres (Y5)</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {s.result.kpis.activeCentresY5}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-ink">Borrowers (Y5)</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatNumber(s.result.kpis.borrowersInRepaymentY5)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
