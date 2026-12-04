import React from 'react';
import { X } from 'lucide-react';
import { getPreset } from '../../engine/presets';
import { simulate } from '../../engine/engine';
import { SimulationInputs } from '../../engine/types';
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
    { name: 'Base Case', tag: 'Standard Plan', result: baseResult, color: '#0071e3' },
    {
      name: 'Conservative',
      tag: 'Stress Test',
      result: conservativeResult,
      color: '#ff9500',
    },
    { name: 'Optimistic', tag: 'High Growth', result: optimisticResult, color: '#34c759' },
    {
      name: 'Active Custom',
      tag: 'Current Lever State',
      result: currentResult,
      color: '#af52de',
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
      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col rounded-3xl bg-white shadow-[0_25px_60px_rgba(0,0,0,0.2)] dark:bg-[#1c1c1e] border border-black/[0.08] dark:border-white/[0.1] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4 dark:border-white/[0.08]">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
              Scenario Comparison Matrix
            </h2>
            <p className="text-xs text-[#86868b]">
              Side-by-side evaluation of Base, Conservative, Optimistic, and active custom levers
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#86868b] hover:bg-black/[0.05] hover:text-[#1d1d1f] dark:hover:bg-white/[0.08] dark:hover:text-white transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Overlaid Cumulative Cash Trajectory */}
          <div className="rounded-2xl border border-black/[0.06] bg-[#f5f5f7]/60 p-4 dark:border-white/[0.08] dark:bg-[#161617]/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                Comparative Cumulative Cash Trajectory (60 Months)
              </span>
              <div className="flex flex-wrap items-center gap-3 text-xs font-sans">
                {scenarios.map((sc) => (
                  <div key={sc.name} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: sc.color }} />
                    <span className="text-[#86868b]">{sc.name}</span>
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
                  stroke="#86868b"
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
                    className="fill-[#86868b] text-[10px] font-sans"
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
                  className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e]"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.04]">
                    <div>
                      <h4 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {sc.name}
                      </h4>
                      <span className="text-[10px] text-[#86868b]">{sc.tag}</span>
                    </div>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: sc.color }}
                    />
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div>
                      <span className="text-[#86868b] text-[11px] block">5-Year Revenue:</span>
                      <span className="font-mono-numbers font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] text-sm">
                        {formatCompactCurrency(k.total5YearRevenue)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#86868b] text-[11px] block">5-Year Profit:</span>
                      <span
                        className={`font-mono-numbers font-semibold text-sm ${
                          isProfitNeg ? 'text-[#ff3b30]' : 'text-[#34c759]'
                        }`}
                      >
                        {formatCompactCurrency(k.total5YearProfit)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#86868b] text-[11px] block">Funding Needed:</span>
                      <span className="font-mono-numbers font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {k.fundingNeeded <= 0 ? 'RM0' : formatCompactCurrency(k.fundingNeeded)}
                      </span>
                      <span className="text-[10px] text-[#86868b] ml-1">
                        (M{k.monthOfLowestCash})
                      </span>
                    </div>

                    <div>
                      <span className="text-[#86868b] text-[11px] block">First Profit:</span>
                      <span className="font-mono-numbers font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {k.firstProfitMonth ? `Month ${k.firstProfitMonth}` : 'Never'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#86868b] text-[11px] block">Year 5 Margin:</span>
                      <span className="font-mono-numbers font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {formatPercent(k.year5OperatingMargin, 1)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#86868b] text-[11px] block">Year 5 Scale:</span>
                      <span className="font-mono-numbers text-[#86868b]">
                        {k.activeCentresY5} centres · {formatNumber(k.borrowersInRepaymentY5)} borrowers
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Annual comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-black/[0.06] dark:border-white/[0.08]">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#f5f5f7]/60 text-[#86868b] dark:bg-[#161617]/60">
                <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
                  <th className="py-3 px-3.5 font-medium font-sans">Metric</th>
                  {scenarios.map((s) => (
                    <th key={s.name} className="py-3 px-3.5 text-right font-medium font-sans">
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04] font-mono-numbers text-[#1d1d1f] dark:text-[#f5f5f7]">
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">5-Year Revenue</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.total5YearRevenue, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">5-Year Total Costs</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.total5YearCosts, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">5-Year Operating Profit</td>
                  {scenarios.map((s) => (
                    <td
                      key={s.name}
                      className={`py-2.5 px-3.5 text-right font-bold ${
                        s.result.kpis.total5YearProfit >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]'
                      }`}
                    >
                      {formatCurrency(s.result.kpis.total5YearProfit, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Funding Needed</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right font-semibold">
                      {formatCurrency(s.result.kpis.fundingNeeded, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Month of Lowest Cash</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      Month {s.result.kpis.monthOfLowestCash}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">First Profitable Month</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {s.result.kpis.firstProfitMonth ? `Month ${s.result.kpis.firstProfitMonth}` : '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Year 5 Revenue</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatCurrency(s.result.kpis.year5Revenue, 0)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Year 5 Margin</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {formatPercent(s.result.kpis.year5OperatingMargin, 1)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Active Centres (Y5)</td>
                  {scenarios.map((s) => (
                    <td key={s.name} className="py-2.5 px-3.5 text-right">
                      {s.result.kpis.activeCentresY5}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-sans font-medium text-[#86868b]">Borrowers (Y5)</td>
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
