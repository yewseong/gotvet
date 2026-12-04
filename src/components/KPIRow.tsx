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
  isSidebarOpen?: boolean;
}

export const KPIRow: React.FC<KPIRowProps> = ({
  kpis,
  isPresenter = false,
  isSidebarOpen = true,
}) => {
  const isLoss = kpis.total5YearProfit < 0;
  const fundingNeededLabel =
    kpis.fundingNeeded <= 0
      ? 'None needed'
      : formatCompactCurrency(kpis.fundingNeeded);

  const tiles = [
    {
      label: '5-Year Revenue',
      value: formatCompactCurrency(kpis.total5YearRevenue),
      fullValue: formatCurrency(kpis.total5YearRevenue, 0),
      sub: 'Cumulative 60 months',
      valueColor: 'text-ink',
    },
    {
      label: '5-Year Operating Profit',
      value: formatCompactCurrency(kpis.total5YearProfit),
      fullValue: formatCurrency(kpis.total5YearProfit, 0),
      sub: isLoss ? 'Net operating deficit' : 'Net operating surplus',
      valueColor: isLoss ? 'text-negative' : 'text-ink',
    },
    {
      label: 'Funding Needed',
      value: fundingNeededLabel,
      fullValue: kpis.fundingNeeded <= 0 ? 'No external funding needed' : formatCurrency(kpis.fundingNeeded, 0),
      sub: kpis.fundingNeeded <= 0 ? 'No external funding needed' : `Trough at Month ${kpis.monthOfLowestCash}`,
      valueColor: kpis.fundingNeeded > 0 ? 'text-negative' : 'text-ink',
    },
    {
      label: 'Lowest Cash Month',
      value: `Month ${kpis.monthOfLowestCash}`,
      fullValue: `Month ${kpis.monthOfLowestCash} (Year ${Math.ceil(kpis.monthOfLowestCash / 12)})`,
      sub: `Trough: -${formatCompactCurrency(kpis.fundingNeeded)}`,
      valueColor: 'text-ink',
    },
    {
      label: 'First Profitable Month',
      value: kpis.firstProfitMonth ? `Month ${kpis.firstProfitMonth}` : 'Not in 5 yrs',
      fullValue: kpis.firstProfitMonth
        ? `Month ${kpis.firstProfitMonth} (Year ${Math.ceil(kpis.firstProfitMonth / 12)})`
        : 'Operating loss throughout 60 months',
      sub: kpis.firstProfitMonth ? 'Operating profit > 0' : 'Deficit across 60m',
      valueColor: kpis.firstProfitMonth ? 'text-ink' : 'text-negative',
    },
    {
      label: 'Year 5 Revenue',
      value: formatCompactCurrency(kpis.year5Revenue),
      fullValue: formatCurrency(kpis.year5Revenue, 0),
      sub: 'Annual run-rate at Y5',
      valueColor: 'text-ink',
    },
    {
      label: 'Year 5 Operating Margin',
      value: formatPercent(kpis.year5OperatingMargin, 1),
      fullValue: `${formatCurrency(kpis.year5Profit, 0)} operating profit`,
      sub: 'Operating profit ÷ Revenue',
      valueColor: kpis.year5OperatingMargin >= 0 ? 'text-ink' : 'text-negative',
    },
    {
      label: 'Active Centres (Y5)',
      value: `${kpis.activeCentresY5}`,
      fullValue: `${kpis.activeCentresY5} signed TVET centres`,
      sub: 'Year 5 network scale',
      valueColor: 'text-ink',
    },
    {
      label: 'Borrowers in Repayment (Y5)',
      value: `${formatNumber(kpis.borrowersInRepaymentY5)}`,
      fullValue: `${formatNumber(kpis.borrowersInRepaymentY5)} borrowers`,
      sub: 'Active payroll deduction',
      valueColor: 'text-ink',
    },
    {
      label: 'Sustained Break-Even',
      value: kpis.sustainedBreakEvenMonth ? `Month ${kpis.sustainedBreakEvenMonth}` : 'None',
      fullValue: kpis.sustainedBreakEvenMonth
        ? `Month ${kpis.sustainedBreakEvenMonth} (consistently positive after)`
        : 'Profit does not stay positive continuously',
      sub: 'Additional metric',
      valueColor: 'text-ink',
      isOptional: true,
    },
  ];

  const gridLayoutClass = isPresenter
    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 @min-[1420px]:grid-cols-10 min-[1700px]:grid-cols-10'
    : isSidebarOpen
    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 @min-[1440px]:grid-cols-10 min-[1820px]:grid-cols-10'
    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 @min-[1420px]:grid-cols-10 min-[1500px]:grid-cols-10';

  return (
    <div className="@container w-full">
      <div className={`grid ${gridLayoutClass} gap-3`}>
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            className={`group flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-3.5 shadow-2xs hover:shadow-xs transition-all duration-200 ${
              isPresenter ? 'p-4 min-h-[120px]' : 'min-h-[105px]'
            }`}
            title={`${tile.label}: ${tile.fullValue} (${tile.sub})`}
          >
            <div>
              {/* Header Label: wraps up to 2 lines without truncation */}
              <div className="flex items-start justify-between gap-1 text-[11px] sm:text-xs font-medium text-ink-muted tracking-tight leading-snug min-h-[2.4em]">
                <span className="break-words line-clamp-2">{tile.label}</span>
                {tile.isOptional && (
                  <span className="text-[9px] text-accent font-mono-numbers shrink-0 ml-0.5 mt-0.5">
                    extra
                  </span>
                )}
              </div>

              {/* Value: stays strictly on 1 line, only negative colored */}
              <div
                className={`mt-1 font-display font-semibold tracking-tight font-mono-numbers whitespace-nowrap overflow-hidden text-ellipsis ${
                  tile.valueColor
                } ${
                  isPresenter
                    ? 'text-2xl xl:text-3xl'
                    : 'text-lg sm:text-xl xl:text-[22px]'
                }`}
              >
                {tile.value}
              </div>
            </div>

            {/* Context Subtitle */}
            <div className="mt-1 text-[11px] text-ink-muted truncate font-sans">
              {tile.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
