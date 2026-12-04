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
    <div className="w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-3.5 dark:border-white/[0.08] bg-[#f5f5f7]/50 dark:bg-[#161617]/50">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
              60-Month Detail Ledger
            </h3>
            <span className="text-[11px] text-[#86868b] font-mono-numbers">
              ({filteredRows.length} months)
            </span>
          </div>
          <p className="text-xs text-[#86868b]">
            Full formula resolution (C, D, E, F, G, H, I, K, L, Mc, N, O, P, Q, R, S, T, U, V, W, X, Y, Z)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Year selector pills */}
          <div className="flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]">
            {(['all', 1, 2, 3, 4, 5] as const).map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  selectedYear === yr
                    ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-[#323236] dark:text-white'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                {yr === 'all' ? 'All 60M' : `Y${yr}`}
              </button>
            ))}
          </div>

          {/* Toggle expand/collapse */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-full border border-black/[0.1] bg-white dark:bg-[#2c2c2e] px-3.5 py-1 text-xs font-medium text-[#1d1d1f] hover:bg-black/[0.04] dark:border-white/[0.12] dark:text-[#f5f5f7] dark:hover:bg-white/[0.08] transition-all active:scale-95"
          >
            {isExpanded ? 'Collapse' : 'Expand Full'}
          </button>

          {/* Export Monthly CSV */}
          <button
            onClick={exportMonthlyCsv}
            className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-3.5 py-1 text-xs font-medium text-white shadow-xs active:scale-95 transition-all"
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
          <thead className="sticky top-0 z-10 border-b border-black/[0.06] bg-[#f5f5f7]/95 backdrop-blur-md text-[#86868b] dark:border-white/[0.08] dark:bg-[#161617]/95">
            <tr>
              <th className="py-2.5 px-3 font-medium font-sans">Month</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">C</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">J</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">D</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">E</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">F</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#0071e3]">G</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#af52de]">H</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#30b0c7]">K</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#34c759]">W</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#ff9500]">Y</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans text-[#1d1d1f] dark:text-[#f5f5f7]">
                I (Rev)
              </th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">L</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">Mc</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">N</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">O</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">P</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">Z</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans text-[#ff3b30]">Q (Cost)</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans">R (Profit)</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">S</th>
              <th className="py-2.5 px-3 font-medium text-right font-sans">T</th>
              <th className="py-2.5 px-3 font-semibold text-right font-sans text-[#0071e3]">U (Cash)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04] font-mono-numbers text-[11px]">
            {filteredRows.map((r) => (
              <tr
                key={r.M}
                className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
              >
                <td className="py-2.5 px-3 font-sans font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                  M{r.M} (Y{r.year})
                </td>
                <td className="py-2.5 px-3 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">{r.C}</td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">{r.J}</td>
                <td className="py-2.5 px-3 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatNumber(r.D)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatNumber(r.E)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.F, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#0071e3]">
                  {formatCurrency(r.G, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#af52de]">
                  {formatCurrency(r.H, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#30b0c7]">
                  {formatCurrency(r.K, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#34c759]">
                  {formatCurrency(r.W, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#ff9500]">
                  {formatCurrency(r.Y, 0)}
                </td>
                <td className="py-2.5 px-3 text-right font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatCurrency(r.I, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.L, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">{formatCurrency(r.Mc, 0)}</td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.N, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.O, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.P, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {r.Z > 0 ? formatCurrency(r.Z, 0) : '—'}
                </td>
                <td className="py-2.5 px-3 text-right font-medium text-[#ff3b30]">
                  {formatCurrency(r.Q, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right font-semibold ${
                    r.R >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]'
                  }`}
                >
                  {formatCurrency(r.R, 0)}
                </td>
                <td className="py-2.5 px-3 text-right text-[#86868b]">
                  {formatCurrency(r.S, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right ${
                    r.T >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]'
                  }`}
                >
                  {formatCurrency(r.T, 0)}
                </td>
                <td
                  className={`py-2.5 px-3 text-right font-semibold ${
                    r.U >= 0 ? 'text-[#0071e3]' : 'text-[#ff3b30]'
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
