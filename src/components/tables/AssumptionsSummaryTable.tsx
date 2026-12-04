import React from 'react';
import { DEFAULTS } from '../../engine/engine';
import { SimulationInputs } from '../../engine/types';
import { formatPercent } from '../../utils/urlState';

interface AssumptionsSummaryTableProps {
  inputs: SimulationInputs;
}

export const AssumptionsSummaryTable: React.FC<AssumptionsSummaryTableProps> = ({ inputs }) => {
  const rows = [
    {
      category: 'Growth & Network',
      name: 'Centres joining in Month 1',
      base: `${DEFAULTS.revenue.centresMonth1} centres`,
      current: `${inputs.revenue.centresMonth1} centres`,
      changed: inputs.revenue.centresMonth1 !== DEFAULTS.revenue.centresMonth1,
    },
    {
      category: 'Growth & Network',
      name: 'Active centres target (Y1-Y5)',
      base: DEFAULTS.revenue.centreTargets.join(', '),
      current: inputs.revenue.centreTargets.join(', '),
      changed: JSON.stringify(inputs.revenue.centreTargets) !== JSON.stringify(DEFAULTS.revenue.centreTargets),
    },
    {
      category: 'Students & Repayment',
      name: 'Students per centre per intake',
      base: `${DEFAULTS.revenue.studentsPerIntake}`,
      current: `${inputs.revenue.studentsPerIntake}`,
      changed: inputs.revenue.studentsPerIntake !== DEFAULTS.revenue.studentsPerIntake,
    },
    {
      category: 'Students & Repayment',
      name: 'Programme duration',
      base: `${DEFAULTS.revenue.programmeMonths} months`,
      current: `${inputs.revenue.programmeMonths} months`,
      changed: inputs.revenue.programmeMonths !== DEFAULTS.revenue.programmeMonths,
    },
    {
      category: 'Students & Repayment',
      name: 'Grace period before repayment',
      base: `${DEFAULTS.revenue.graceMonths} months`,
      current: `${inputs.revenue.graceMonths} months`,
      changed: inputs.revenue.graceMonths !== DEFAULTS.revenue.graceMonths,
    },
    {
      category: 'Students & Repayment',
      name: 'Programme completion rate',
      base: formatPercent(DEFAULTS.revenue.completionRate, 0),
      current: formatPercent(inputs.revenue.completionRate, 0),
      changed: inputs.revenue.completionRate !== DEFAULTS.revenue.completionRate,
    },
    {
      category: 'Students & Repayment',
      name: 'Share of students on PTPK loans',
      base: formatPercent(DEFAULTS.revenue.ptpkShare, 0),
      current: formatPercent(inputs.revenue.ptpkShare, 0),
      changed: inputs.revenue.ptpkShare !== DEFAULTS.revenue.ptpkShare,
    },
    {
      category: 'Students & Repayment',
      name: 'Average monthly instalment',
      base: `RM${DEFAULTS.revenue.instalment}`,
      current: `RM${inputs.revenue.instalment}`,
      changed: inputs.revenue.instalment !== DEFAULTS.revenue.instalment,
    },
    {
      category: 'Students & Repayment',
      name: 'Past cohorts brought per centre',
      base: `${DEFAULTS.revenue.pastCohorts} cohorts`,
      current: `${inputs.revenue.pastCohorts} cohorts`,
      changed: inputs.revenue.pastCohorts !== DEFAULTS.revenue.pastCohorts,
    },
    {
      category: 'Students & Repayment',
      name: 'Alumni past repayment factor',
      base: formatPercent(DEFAULTS.revenue.alumniFactor, 0),
      current: formatPercent(inputs.revenue.alumniFactor, 0),
      changed: inputs.revenue.alumniFactor !== DEFAULTS.revenue.alumniFactor,
    },
    {
      category: 'Pricing & Fees',
      name: 'Base collection fee rate (PTPK)',
      base: formatPercent(DEFAULTS.revenue.baseFeeRate, 1),
      current: formatPercent(inputs.revenue.baseFeeRate, 1),
      changed: inputs.revenue.baseFeeRate !== DEFAULTS.revenue.baseFeeRate,
    },
    {
      category: 'Pricing & Fees',
      name: 'Uplift fee rate (PTPK)',
      base: formatPercent(DEFAULTS.revenue.upliftFeeRate, 0),
      current: formatPercent(inputs.revenue.upliftFeeRate, 0),
      changed: inputs.revenue.upliftFeeRate !== DEFAULTS.revenue.upliftFeeRate,
    },
    {
      category: 'Pricing & Fees',
      name: 'Centre pricing model',
      base: DEFAULTS.revenue.centrePricing === 1 ? 'Flat RM1,000/mo' : 'RM110/student',
      current: inputs.revenue.centrePricing === 1 ? 'Flat RM1,000/mo' : 'RM110/student',
      changed: inputs.revenue.centrePricing !== DEFAULTS.revenue.centrePricing,
    },
    {
      category: 'Pricing & Fees',
      name: 'Employer placement fee',
      base: `RM${DEFAULTS.revenue.placementFee}/hire`,
      current: `RM${inputs.revenue.placementFee}/hire`,
      changed: inputs.revenue.placementFee !== DEFAULTS.revenue.placementFee,
    },
    {
      category: 'Pricing & Fees',
      name: 'Graduate placement rate',
      base: formatPercent(DEFAULTS.revenue.placedShare, 0),
      current: formatPercent(inputs.revenue.placedShare, 0),
      changed: inputs.revenue.placedShare !== DEFAULTS.revenue.placedShare,
    },
    {
      category: 'Reactivation',
      name: 'Reactivation fee rate',
      base: formatPercent(DEFAULTS.revenue.reactivationFeeRate, 0),
      current: formatPercent(inputs.revenue.reactivationFeeRate, 0),
      changed: inputs.revenue.reactivationFeeRate !== DEFAULTS.revenue.reactivationFeeRate,
    },
    {
      category: 'Reactivation',
      name: 'Reactivated borrowers target (Y1-Y5)',
      base: DEFAULTS.revenue.reactivatedTargets.join(', '),
      current: inputs.revenue.reactivatedTargets.join(', '),
      changed: JSON.stringify(inputs.revenue.reactivatedTargets) !== JSON.stringify(DEFAULTS.revenue.reactivatedTargets),
    },
    {
      category: 'Team & Operations',
      name: 'Employer statutory costs (EPF/SOCSO/EIS)',
      base: formatPercent(DEFAULTS.costs.statutoryRate, 0),
      current: formatPercent(inputs.costs.statutoryRate, 0),
      changed: inputs.costs.statutoryRate !== DEFAULTS.costs.statutoryRate,
    },
    {
      category: 'Team & Operations',
      name: 'Founder & Tech market-pay phase-in',
      base: DEFAULTS.costs.marketPayPhaseIn.map((v) => formatPercent(v, 0)).join(', '),
      current: inputs.costs.marketPayPhaseIn.map((v) => formatPercent(v, 0)).join(', '),
      changed: JSON.stringify(inputs.costs.marketPayPhaseIn) !== JSON.stringify(DEFAULTS.costs.marketPayPhaseIn),
    },
    {
      category: 'Platform Build',
      name: 'Build contingency',
      base: formatPercent(DEFAULTS.build.contingency, 0),
      current: formatPercent(inputs.build.contingency, 0),
      changed: inputs.build.contingency !== DEFAULTS.build.contingency,
    },
    {
      category: 'Cash & PTPK Delay',
      name: 'PTPK payment timing delay',
      base: `${DEFAULTS.costs.ptpkPaymentDelayMonths} months`,
      current: `${inputs.costs.ptpkPaymentDelayMonths} months`,
      changed: inputs.costs.ptpkPaymentDelayMonths !== DEFAULTS.costs.ptpkPaymentDelayMonths,
    },
  ];

  const changedCount = rows.filter((r) => r.changed).length;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#1c1c1e]">
      <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-3.5 dark:border-white/[0.08] bg-[#f5f5f7]/50 dark:bg-[#161617]/50">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            Model Assumptions & Parameters Audit
          </h3>
          <p className="text-xs text-[#86868b]">
            Current configuration compared with official Base spreadsheet defaults
          </p>
        </div>
        <div className="text-xs font-sans">
          {changedCount === 0 ? (
            <span className="text-[#34c759] font-medium">
              Matches Base Defaults
            </span>
          ) : (
            <span className="text-[#ff9500] font-medium font-mono-numbers">
              {changedCount} driver{changedCount > 1 ? 's' : ''} modified from Base
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-black/[0.06] bg-[#f5f5f7]/30 text-[#86868b] dark:border-white/[0.08] dark:bg-[#161617]/30">
              <th className="py-3 px-3.5 font-medium font-sans">Category</th>
              <th className="py-3 px-3.5 font-medium font-sans">Driver / Lever</th>
              <th className="py-3 px-3.5 font-medium font-sans">Base Default</th>
              <th className="py-3 px-3.5 font-medium text-right font-sans">Active Value</th>
              <th className="py-3 px-3.5 font-medium text-center font-sans w-24">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04]">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={`hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors ${
                  row.changed ? 'bg-[#ff9500]/[0.04]' : ''
                }`}
              >
                <td className="py-2.5 px-3.5 text-[#86868b] font-medium">
                  {row.category}
                </td>
                <td className="py-2.5 px-3.5 text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">
                  {row.name}
                </td>
                <td className="py-2.5 px-3.5 text-[#86868b] font-mono-numbers">{row.base}</td>
                <td
                  className={`py-2.5 px-3.5 text-right font-mono-numbers font-medium ${
                    row.changed
                      ? 'text-[#ff9500] font-semibold'
                      : 'text-[#1d1d1f] dark:text-[#f5f5f7]'
                  }`}
                >
                  {row.current}
                </td>
                <td className="py-2.5 px-3.5 text-center">
                  {row.changed ? (
                    <span className="text-[10px] text-[#ff9500] bg-[#ff9500]/10 px-2 py-0.5 rounded-full font-medium">
                      Modified
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#86868b]">Default</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
