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
    <div className="w-full overflow-hidden rounded-2xl border border-subtle bg-surface shadow-xs">
      <div className="border-b border-subtle px-5 py-3.5 bg-subtle/40">
        <h3 className="text-sm font-semibold tracking-tight text-ink">
          Annual Costs, Operating Profit & Cash (Spreadsheet Summary Rows 17–23)
        </h3>
        <p className="text-xs text-ink-muted">
          Expenditure by category, operating profit margin, and cumulative cash reserves (All figures in RM)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-subtle bg-subtle/60 text-ink">
              <th className="py-3 px-3.5 font-semibold font-sans">Year</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Total Revenue</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Staff & Statutory</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Commissions</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Marketing</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Tech, Ops & Build</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Office, Travel, Legal</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Total Costs</th>
              <th className="py-3 px-3.5 font-bold text-right font-sans text-ink">
                Operating Profit
              </th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Year-End Cash</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Headcount</th>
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
                <td className="py-3 px-3.5 text-right text-ink font-medium">
                  {formatCurrency(y.revenue, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink-muted">
                  {formatCurrency(y.staff, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink-muted">
                  {formatCurrency(y.commissions, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink-muted">
                  {formatCurrency(y.marketing, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink-muted">
                  {formatCurrency(y.techOpsBuild, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink-muted">
                  {formatCurrency(y.officeTravelLegal, 2)}
                </td>
                <td className="py-3 px-3.5 text-right font-medium text-ink">
                  {formatCurrency(y.costs, 2)}
                </td>
                <td
                  className={`py-3 px-3.5 text-right font-semibold ${
                    y.profit >= 0 ? 'text-ink' : 'text-negative'
                  }`}
                >
                  {formatCurrency(y.profit, 2)}
                </td>
                <td
                  className={`py-3 px-3.5 text-right font-medium ${
                    y.yearEndCash >= 0 ? 'text-ink' : 'text-negative'
                  }`}
                >
                  {formatCurrency(y.yearEndCash, 2)}
                </td>
                <td className="py-3 px-3.5 text-right text-ink">
                  {y.headcount}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-subtle bg-subtle/80 font-mono-numbers font-semibold text-ink">
              <td className="py-3.5 px-3.5 font-sans">5-Year Total</td>
              <td className="py-3.5 px-3.5 text-right text-ink font-bold">{formatCurrency(totals.revenue, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.staff, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.commissions, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.marketing, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.techOpsBuild, 2)}</td>
              <td className="py-3.5 px-3.5 text-right">{formatCurrency(totals.officeTravelLegal, 2)}</td>
              <td className="py-3.5 px-3.5 text-right font-semibold text-ink">
                {formatCurrency(totals.costs, 2)}
              </td>
              <td
                className={`py-3.5 px-3.5 text-right font-bold ${
                  totals.profit >= 0 ? 'text-ink' : 'text-negative'
                }`}
              >
                {formatCurrency(totals.profit, 2)}
              </td>
              <td className="py-3.5 px-3.5 text-right text-ink-muted font-normal">—</td>
              <td className="py-3.5 px-3.5 text-right text-ink-muted font-normal">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
