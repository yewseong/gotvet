import React from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatCurrency } from '../../utils/urlState';

interface AnnualCostsTableProps {
  years: AnnualSummary[];
}

export const AnnualCostsTable: React.FC<AnnualCostsTableProps> = ({ years }) => {
  const totals = {
    revenue: years.reduce((a, y) => a + y.revenue, 0),
    staff: years.reduce((a, y) => a + y.staff, 0),
    commissions: years.reduce((a, y) => a + y.commissions, 0),
    marketing: years.reduce((a, y) => a + y.marketing, 0),
    techOpsBuild: years.reduce((a, y) => a + y.techOpsBuild, 0),
    officeTravelLegal: years.reduce((a, y) => a + y.officeTravelLegal, 0),
    costs: years.reduce((a, y) => a + y.costs, 0),
    profit: years.reduce((a, y) => a + y.profit, 0),
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e]">
      <div className="border-b border-black/[0.06] px-5 py-3.5 dark:border-white/[0.08] bg-[#f5f5f7]/50 dark:bg-[#161617]/50">
        <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
          Annual Costs, Operating Profit & Cash (Spreadsheet Summary Rows 17–23)
        </h3>
        <p className="text-xs text-[#86868b]">
          Expenditure by category, operating profit margin, and cumulative cash reserves (All figures in RM)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-black/[0.06] bg-[#f5f5f7]/30 text-[#86868b] dark:border-white/[0.08] dark:bg-[#161617]/30">
              <th className="py-3 px-3.5 font-medium font-sans">Year</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Total Revenue</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Staff & Statutory</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Commissions</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Marketing</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Tech, Ops & Build</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Office, Travel, Legal</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#ff3b30]">Total Costs</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans text-[#1d1d1f] dark:text-[#f5f5f7]">
                Operating Profit
              </th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Year-End Cash</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Headcount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04] font-mono-numbers">
            {years.map((y) => (
              <tr
                key={y.year}
                className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
              >
                <td className="py-3 px-3.5 font-sans font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                  Year {y.year}
                </td>
                <td className="py-3 px-3.5 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatCurrency(y.revenue, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#86868b] dark:text-slate-300">
                  {formatCurrency(y.staff, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#86868b] dark:text-slate-300">
                  {formatCurrency(y.commissions, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#86868b] dark:text-slate-300">
                  {formatCurrency(y.marketing, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#86868b] dark:text-slate-300">
                  {formatCurrency(y.techOpsBuild, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#86868b] dark:text-slate-300">
                  {formatCurrency(y.officeTravelLegal, 2)}
                </td>
                <td className="py-3 px-3.5 text-right font-medium text-[#ff3b30]">
                  {formatCurrency(y.costs, 2)}
                </td>
                <td
                  className={`py-3 px-3.5 text-right font-semibold ${
                    y.profit >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]'
                  }`}
                >
                  {formatCurrency(y.profit, 2)}
                </td>
                <td
                  className={`py-3 px-3.5 text-right font-medium ${
                    y.yearEndCash >= 0 ? 'text-[#0071e3]' : 'text-[#ff3b30]'
                  }`}
                >
                  {formatCurrency(y.yearEndCash, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {y.headcount}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-black/[0.1] bg-[#f5f5f7]/70 font-mono-numbers font-semibold text-[#1d1d1f] dark:border-white/[0.12] dark:bg-[#161617]/70 dark:text-[#f5f5f7]">
              <td className="py-3.5 px-3.5 font-sans">5-Year Total</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.revenue, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.staff, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.commissions, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.marketing, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.techOpsBuild, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.officeTravelLegal, 2)}</td>
              <td className="py-3.5 px-3.5 text-right text-[#ff3b30]">
                {formatCurrency(totals.costs, 2)}
              </td>
              <td
                className={`py-3.5 px-3.5 text-right font-bold ${
                  totals.profit >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]'
                }`}
              >
                {formatCurrency(totals.profit, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-[#86868b] font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right text-[#86868b] font-normal">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
