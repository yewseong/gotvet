import React from 'react';
import { SimulationKPIs } from '../engine/types';
import {
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
  formatPercent,
} from '../utils/urlState';

interface KPIRowProps {
  kpis: SimulationKPIs;
  isPresenter?: boolean;
}

export const KPIRow: React.FC<KPIRowProps> = ({ kpis, isPresenter = false }) => {
  const isLoss = kpis.total5YearProfit < 0;
  const fundingNeededLabel =
    kpis.fundingNeeded <= 0
      ? 'No external funding needed'
      : formatCompactCurrency(kpis.fundingNeeded);

  const tiles = [
    {
      label: '5-Year Revenue',
      value: formatCompactCurrency(kpis.total5YearRevenue),
      fullValue: formatCurrency(kpis.total5YearRevenue, 0),
      sub: 'Cumulative 60 months',
      valueColor: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    },
    {
      label: '5-Year Operating Profit',
      value: formatCompactCurrency(kpis.total5YearProfit),
      fullValue: formatCurrency(kpis.total5YearProfit, 0),
      sub: isLoss ? 'Net operating deficit' : 'Net operating surplus',
      valueColor: isLoss ? 'text-[#ff3b30]' : 'text-[#34c759]',
    },
    {
      label: 'Funding Needed',
      value: fundingNeededLabel,
      fullValue: kpis.fundingNeeded <= 0 ? 'RM0' : formatCurrency(kpis.fundingNeeded, 0),
      sub: `Trough at Month ${kpis.monthOfLowestCash}`,
      valueColor: kpis.fundingNeeded > 0 ? 'text-[#ff3b30]' : 'text-[#34c759]',
    },
    {
      label: 'Lowest Cash Month',
      value: `Month ${kpis.monthOfLowestCash}`,
      fullValue: `Month ${kpis.monthOfLowestCash} (Year ${Math.ceil(kpis.monthOfLowestCash / 12)})`,
      sub: `Trough: -${formatCompactCurrency(kpis.fundingNeeded)}`,
      valueColor: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    },
    {
      label: 'First Profitable Month',
      value: kpis.firstProfitMonth ? `Month ${kpis.firstProfitMonth}` : 'Not in 5 yrs',
      fullValue: kpis.firstProfitMonth
        ? `Month ${kpis.firstProfitMonth} (Year ${Math.ceil(kpis.firstProfitMonth / 12)})`
        : 'Operating loss throughout 60 months',
      sub: kpis.firstProfitMonth ? 'Operating profit > 0' : 'Deficit across 60m',
      valueColor: kpis.firstProfitMonth ? 'text-[#1d1d1f] dark:text-[#f5f5f7]' : 'text-[#ff3b30]',
    },
    {
      label: 'Year 5 Revenue',
      value: formatCompactCurrency(kpis.year5Revenue),
      fullValue: formatCurrency(kpis.year5Revenue, 0),
      sub: 'Annual run-rate at Y5',
      valueColor: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    },
    {
      label: 'Year 5 Operating Margin',
      value: formatPercent(kpis.year5OperatingMargin, 1),
      fullValue: `${formatCurrency(kpis.year5Profit, 0)} operating profit`,
      sub: 'Operating profit ÷ Revenue',
      valueColor: kpis.year5OperatingMargin >= 0 ? 'text-[#34c759]' : 'text-[#ff3b30]',
    },
    {
      label: 'Active Centres (Y5)',
      value: `${kpis.activeCentresY5}`,
      fullValue: `${kpis.activeCentresY5} signed TVET centres`,
      sub: 'Year 5 network scale',
      valueColor: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    },
    {
      label: 'Borrowers in Repayment (Y5)',
      value: `${formatNumber(kpis.borrowersInRepaymentY5)}`,
      fullValue: `${formatNumber(kpis.borrowersInRepaymentY5)} borrowers`,
      sub: 'Active payroll deduction',
      valueColor: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    },
    {
      label: 'Sustained Break-Even',
      value: kpis.sustainedBreakEvenMonth ? `Month ${kpis.sustainedBreakEvenMonth}` : 'None',
      fullValue: kpis.sustainedBreakEvenMonth
        ? `Month ${kpis.sustainedBreakEvenMonth} (consistently positive after)`
        : 'Profit does not stay positive continuously',
      sub: 'Additional metric',
      valueColor: kpis.sustainedBreakEvenMonth ? 'text-[#0071e3]' : 'text-[#86868b]',
      isOptional: true,
    },
  ];

  return (
    <div className="w-full">
      <div
        className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-10 gap-3 ${
          isPresenter ? 'scale-100' : ''
        }`}
      >
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            className={`group flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#1c1c1e] transition-all duration-200 ${
              isPresenter ? 'p-4 min-h-[115px]' : 'min-h-[102px]'
            }`}
            title={`${tile.label}: ${tile.fullValue} (${tile.sub})`}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium text-[#86868b] tracking-tight">
                <span className="truncate">{tile.label}</span>
                {tile.isOptional && (
                  <span className="text-[9px] text-[#0071e3] font-mono-numbers">extra</span>
                )}
              </div>
              <div
                className={`mt-1 font-display font-semibold tracking-tight font-mono-numbers ${tile.valueColor} ${
                  isPresenter ? 'text-2xl' : 'text-lg xl:text-[21px]'
                }`}
              >
                {tile.value}
              </div>
            </div>
            <div className="mt-1 text-[11px] text-[#86868b] truncate font-sans">
              {tile.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
