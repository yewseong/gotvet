import React from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatCurrency, formatNumber } from '../../utils/urlState';

interface AnnualRevenueTableProps {
  years: AnnualSummary[];
}

export const AnnualRevenueTable: React.FC<AnnualRevenueTableProps> = ({ years }) => {
  const totals = {
    students: years.reduce((a, y) => a + y.students, 0),
    collections: years.reduce((a, y) => a + y.collections, 0),
    baseFee: years.reduce((a, y) => a + y.baseFee, 0),
    upliftFee: years.reduce((a, y) => a + y.upliftFee, 0),
    centreFees: years.reduce((a, y) => a + y.centreFees, 0),
    placementFees: years.reduce((a, y) => a + y.placementFees, 0),
    reactivationFees: years.reduce((a, y) => a + y.reactivationFees, 0),
    revenue: years.reduce((a, y) => a + y.revenue, 0),
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e]">
      <div className="border-b border-black/[0.06] px-5 py-3.5 dark:border-white/[0.08] bg-[#f5f5f7]/50 dark:bg-[#161617]/50">
        <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
          Annual Revenue Projection (Spreadsheet Summary Rows 1–7)
        </h3>
        <p className="text-xs text-[#86868b]">
          5-year scale, collections through platform, and revenue by stream (All figures in RM)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-black/[0.06] bg-[#f5f5f7]/30 text-[#86868b] dark:border-white/[0.08] dark:bg-[#161617]/30">
              <th className="py-3 px-3.5 font-medium font-sans">Year</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Centres (YE)</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Students</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Borrowers (YE)</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Collections</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#0071e3]">Base Fee (5%)</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#af52de]">Uplift Fee (15%)</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#30b0c7]">Centre Fees</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#34c759]">Placement Fees</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans text-[#ff9500]">Reactivation Fees</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans text-[#1d1d1f] dark:text-[#f5f5f7]">
                Total Revenue
              </th>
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
                  {y.centres}
                </td>
                <td className="py-3 px-3.5 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatNumber(y.students)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatNumber(y.borrowers)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatCurrency(y.collections, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#0071e3]">
                  {formatCurrency(y.baseFee, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#af52de]">
                  {formatCurrency(y.upliftFee, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#30b0c7]">
                  {formatCurrency(y.centreFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#34c759]">
                  {formatCurrency(y.placementFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-[#ff9500]">
                  {formatCurrency(y.reactivationFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {formatCurrency(y.revenue, 2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-black/[0.1] bg-[#f5f5f7]/70 font-mono-numbers font-semibold text-[#1d1d1f] dark:border-white/[0.12] dark:bg-[#161617]/70 dark:text-[#f5f5f7]">
              <td className="py-3.5 px-3.5 font-sans">5-Year Total</td>
              <td className="py-3.5 px-3.5 text-right text-[#86868b] font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right">{formatNumber(totals.students)}</td>
              <td className="py-3.5 px-3.5 text-right text-[#86868b] font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.collections, 2)}</td>
              <td className="py-3.5 px-3.5 text-right text-[#0071e3]">
                {formatCurrency(totals.baseFee, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-[#af52de]">
                {formatCurrency(totals.upliftFee, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-[#30b0c7]">
                {formatCurrency(totals.centreFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-[#34c759]">
                {formatCurrency(totals.placementFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-[#ff9500]">
                {formatCurrency(totals.reactivationFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right font-bold text-[#1d1d1f] dark:text-white">
                {formatCurrency(totals.revenue, 2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
