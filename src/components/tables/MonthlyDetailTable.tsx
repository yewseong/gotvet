import React, { useState } from 'react';
import { MonthlyRow } from '../../engine/types';
import { formatCurrency, formatNumber } from '../../utils/urlState';

interface MonthlyDetailTableProps {
  rows: MonthlyRow[];
}

export const MonthlyDetailTable: React.FC<MonthlyDetailTableProps> = ({ rows }) => {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const filteredRows = selectedYear === 'all' ? rows : rows.filter((r) => r.year === selectedYear);

  const exportMonthlyCsv = () => {
    const headers = [
      'Month',
      'Year',
      'Active Centres (C)',
      'New Centres (J)',
      'Students Enrolled (D)',
      'Borrowers in Repayment (E)',
      'Collections (F)',
      'Base Fee (G)',
      'Uplift Fee (H)',
      'Centre Fees (K)',
      'Graduates (V)',
      'Placement Fees (W)',
      'Reactivated Borrowers (X)',
      'Reactivation Fees (Y)',
      'Total Revenue (I)',
      'Staff (L)',
      'Commissions (Mc)',
      'Marketing (N)',
      'Tech & Ops (O)',
      'Office, Travel, Legal (P)',
      'Platform Build (Z)',
      'Total Costs (Q)',
      'Operating Profit (R)',
      'Cash Received (S)',
      'Net Cash Flow (T)',
      'Cumulative Cash (U)',
    ];

    const csvContent = [
      headers.join(','),
      ...rows.map((r) =>
        [
          r.M,
          r.year,
          r.C,
          r.J,
          r.D,
          r.E,
          r.F.toFixed(2),
          r.G.toFixed(2),
          r.H.toFixed(2),
          r.K.toFixed(2),
          r.V,
          r.W.toFixed(2),
          r.X,
          r.Y.toFixed(2),
          r.I.toFixed(2),
          r.L.toFixed(2),
          r.Mc.toFixed(2),
          r.N.toFixed(2),
          r.O.toFixed(2),
          r.P.toFixed(2),
          r.Z.toFixed(2),
          r.Q.toFixed(2),
          r.R.toFixed(2),
          r.S.toFixed(2),
          r.T.toFixed(2),
          r.U.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'ptpk-simulation-monthly-60-months.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-subtle bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle px-5 py-3.5 bg-subtle/40">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-ink">
              60-Month Detail Ledger
            </h3>
            <span className="text-[11px] text-ink-muted font-mono-numbers">
              ({filteredRows.length} months)
            </span>
          </div>
          <p className="text-xs text-ink-muted">
            Full formula resolution (C, D, E, F, G, H, I, K, L, Mc, N, O, P, Q, R, S, T, U, V, W, X, Y, Z)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Year selector segmented control */}
          <div className="flex items-center gap-1 rounded-full bg-subtle/60 p-1">
            {(['all', 1, 2, 3, 4, 5] as const).map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  selectedYear === yr
                    ? 'bg-accent text-white shadow-xs'
                    : 'text-ink hover:text-ink-muted'
                }`}
              >
                {yr === 'all' ? 'All 60M' : `Y${yr}`}
              </button>
            ))}
          </div>

          {/* Toggle expand/collapse */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-full border border-subtle bg-surface px-3.5 py-1 text-xs font-medium text-ink hover:bg-subtle/40 transition-all active:scale-95"
          >
            {isExpanded ? 'Collapse' : 'Expand Full'}
          </button>

          {/* Export Monthly CSV */}
          <button
            onClick={exportMonthlyCsv}
            className="rounded-full bg-accent hover:bg-accent-hover px-3.5 py-1 text-xs font-medium text-white shadow-xs active:scale-95 transition-all"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div
        className={`overflow-x-auto transition-all ${
          isExpanded ? 'max-h-[750px]' : 'max-h-[380px]'
        }`}
      >
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 z-10 border-b border-subtle bg-subtle/90 backdrop-blur-md text-ink">
            <tr>
              <th className="py-2.5 px-3 font-semibold font-sans">Month</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">C</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">J</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">D</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">E</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">F</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">G</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">H</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">K</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">W</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">Y</th>
              <th className="py-2.5 px-3 font-bold text-right font-sans text-ink">
                I (Rev)
              </th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">L</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">Mc</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">N</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">O</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">P</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">Z</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">Q (Cost)</th>
              <th className="py-2.5 px-3 font-bold text-right font-sans">R (Profit)</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">S</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">T</th>
              <th className="py-2.5 px-3 font-bold text-right font-sans">U (Cash)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle/50 font-mono-numbers text-[11px]">
            {filteredRows.map((r) => (
              <tr
                key={r.M}
                className="hover:bg-subtle/30 transition-colors"
              >
                <td className="py-2.5 px-3 font-sans font-medium text-ink">
                  M{r.M} (Y{r.year})
                </td>
                <td className="py-2.5 px-3 text-right text-ink">{r.C}</td>
                <td className="py-2.5 px-3 text-right text-ink-muted">{r.J}</td>
                <td className="py-2.5 px-3 text-right text-ink">
                  {formatNumber(r.D)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink">
                  {formatNumber(r.E)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.F, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-chart-1 font-medium">
                  {formatCurrency(r.G, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-chart-2 font-medium">
                  {formatCurrency(r.H, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-chart-3 font-medium">
                  {formatCurrency(r.K, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-chart-2 font-medium">
                  {formatCurrency(r.W, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink font-medium">
                  {formatCurrency(r.Y, 0)}
                </td>
                <td className="py-2.5 px-3 text-right font-semibold text-ink">
                  {formatCurrency(r.I, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.L, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">{formatCurrency(r.Mc, 0)}</td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.N, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.O, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.P, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {r.Z > 0 ? formatCurrency(r.Z, 0) : '—'}
                </td>
                <td className="py-2.5 px-3 text-right font-medium text-ink">
                  {formatCurrency(r.Q, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right font-semibold ${
                    r.R >= 0 ? 'text-ink' : 'text-negative'
                  }`}
                >
                  {formatCurrency(r.R, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-ink-muted">
                  {formatCurrency(r.S, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right ${
                    r.T >= 0 ? 'text-ink' : 'text-negative'
                  }`}
                >
                  {formatCurrency(r.T, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right font-semibold ${
                    r.U >= 0 ? 'text-ink' : 'text-negative'
                  }`}
                >
                  {formatCurrency(r.U, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
