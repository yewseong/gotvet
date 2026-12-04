import React from 'react';
import { AnnualSummary } from '../../engine/types';
import { formatCurrency, formatNumber } from '../../utils/urlState';
import { REVENUE_STREAM_COLORS } from '../../theme/chartColors';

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
    <div className="w-full overflow-hidden rounded-2xl border border-subtle bg-surface shadow-xs">
      <div className="border-b border-subtle px-5 py-3.5 bg-subtle/40">
        <h3 className="text-sm font-semibold tracking-tight text-ink">
          Annual Revenue Projection (Spreadsheet Summary Rows 1–7)
        </h3>
        <p className="text-xs text-ink-muted">
          5-year scale, collections through platform, and revenue by stream (All figures in RM)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-subtle bg-subtle/60 text-ink">
              <th className="py-3 px-3.5 font-semibold font-sans">Year</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Centres (YE)</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Students</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Borrowers (YE)</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Collections</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">
                <span className="inline-block w-2 h-2 rounded-xs mr-1 align-middle" style={{ backgroundColor: REVENUE_STREAM_COLORS.baseFee }} />
                Base Fee (5%)
              </th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">
                <span className="inline-block w-2 h-2 rounded-xs mr-1 align-middle" style={{ backgroundColor: REVENUE_STREAM_COLORS.upliftFee }} />
                Uplift Fee (15%)
              </th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">
                <span className="inline-block w-2 h-2 rounded-xs mr-1 align-middle" style={{ backgroundColor: REVENUE_STREAM_COLORS.centreFees }} />
                Centre Fees
              </th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">
                <span className="inline-block w-2 h-2 rounded-xs mr-1 align-middle" style={{ backgroundColor: REVENUE_STREAM_COLORS.placementFees }} />
                Placement Fees
              </th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">
                <span className="inline-block w-2 h-2 rounded-xs mr-1 align-middle" style={{ backgroundColor: REVENUE_STREAM_COLORS.reactivationFees }} />
                Reactivation Fees
              </th>
              <th className="py-3 px-3.5 font-bold text-right font-sans text-ink">
                Total Revenue
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle/50 font-mono-numbers">
            {years.map((y) => (
              <tr
                key={y.year}
                className="hover:bg-subtle/30 transition-colors"
              >
                <td className="py-3 px-3.5 font-sans font-medium text-ink">
                  Year {y.year}
                </td>
                <td className="py-3 px-3.5 text-right text-ink">
                  {y.centres}
                </td>
                <td className="py-3 px-3.5 text-right text-ink">
                  {formatNumber(y.students)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink">
                  {formatNumber(y.borrowers)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink">
                  {formatCurrency(y.collections, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-chart-1 font-medium">
                  {formatCurrency(y.baseFee, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-chart-2 font-medium">
                  {formatCurrency(y.upliftFee, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-chart-3 font-medium">
                  {formatCurrency(y.centreFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-chart-2 font-medium">
                  {formatCurrency(y.placementFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink font-medium">
                  {formatCurrency(y.reactivationFees, 2)}
                </td>
                <td className="py-3 px-3.5 text-right font-semibold text-ink">
                  {formatCurrency(y.revenue, 2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-subtle bg-subtle/80 font-mono-numbers font-semibold text-ink">
              <td className="py-3.5 px-3.5 font-sans">5-Year Total</td>
              <td className="py-3.5 px-3.5 text-right text-ink-muted font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right">{formatNumber(totals.students)}</td>
              <td className="py-3.5 px-3.5 text-right text-ink-muted font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.collections, 2)}</td>
              <td className="py-3.5 px-3.5 text-right text-chart-1">
                {formatCurrency(totals.baseFee, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-chart-2">
                {formatCurrency(totals.upliftFee, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-chart-3">
                {formatCurrency(totals.centreFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-chart-2">
                {formatCurrency(totals.placementFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-ink">
                {formatCurrency(totals.reactivationFees, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right font-bold text-ink">
                {formatCurrency(totals.revenue, 2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
