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
      category: 'Operating Costs',
      name: 'Cloud hosting & tools (Y1-Y5)',
      base: DEFAULTS.costs.cloudPerMonth.map((v) => `RM${v}`).join(', '),
      current: inputs.costs.cloudPerMonth.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.costs.cloudPerMonth) !== JSON.stringify(DEFAULTS.costs.cloudPerMonth),
    },
    {
      category: 'Operating Costs',
      name: 'Office and utilities (Y1-Y5)',
      base: DEFAULTS.costs.officePerMonth.map((v) => `RM${v}`).join(', '),
      current: inputs.costs.officePerMonth.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.costs.officePerMonth) !== JSON.stringify(DEFAULTS.costs.officePerMonth),
    },
    {
      category: 'Operating Costs',
      name: 'Partner referral commission rate (Y1-Y5)',
      base: DEFAULTS.costs.referralRate.map((v) => formatPercent(v, 0)).join(', '),
      current: inputs.costs.referralRate.map((v) => formatPercent(v, 0)).join(', '),
      changed: JSON.stringify(inputs.costs.referralRate) !== JSON.stringify(DEFAULTS.costs.referralRate),
    },
    {
      category: 'Operating Costs',
      name: 'Centre marketing & events (Y1-Y5)',
      base: DEFAULTS.costs.centreMarketingPerYear.map((v) => `RM${v}`).join(', '),
      current: inputs.costs.centreMarketingPerYear.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.costs.centreMarketingPerYear) !== JSON.stringify(DEFAULTS.costs.centreMarketingPerYear),
    },
    {
      category: 'Operating Costs',
      name: 'Legal, audit & compliance (Y1-Y5)',
      base: DEFAULTS.costs.legalPerYear.map((v) => `RM${v}`).join(', '),
      current: inputs.costs.legalPerYear.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.costs.legalPerYear) !== JSON.stringify(DEFAULTS.costs.legalPerYear),
    },
    {
      category: 'Operating Costs',
      name: 'Sales commission per centre',
      base: `RM${DEFAULTS.costs.salesCommissionPerCentre[0]}`,
      current: `RM${inputs.costs.salesCommissionPerCentre[0]}`,
      changed: JSON.stringify(inputs.costs.salesCommissionPerCentre) !== JSON.stringify(DEFAULTS.costs.salesCommissionPerCentre),
    },
    {
      category: 'Operating Costs',
      name: 'Payment gateway processing fee',
      base: formatPercent(DEFAULTS.costs.paymentFeeRate[0], 1),
      current: formatPercent(inputs.costs.paymentFeeRate[0], 1),
      changed: JSON.stringify(inputs.costs.paymentFeeRate) !== JSON.stringify(DEFAULTS.costs.paymentFeeRate),
    },
    {
      category: 'Platform Build',
      name: 'Total project cost cap',
      base: `RM${DEFAULTS.build.projectCap.toLocaleString()}`,
      current: `RM${inputs.build.projectCap.toLocaleString()}`,
      changed: inputs.build.projectCap !== DEFAULTS.build.projectCap,
    },
    {
      category: 'Platform Build',
      name: 'Total module budgets (M1-M3)',
      base: `RM${DEFAULTS.build.modules.reduce((a, m) => a + m.budget, 0).toLocaleString()}`,
      current: `RM${inputs.build.modules.reduce((a, m) => a + m.budget, 0).toLocaleString()}`,
      changed: JSON.stringify(inputs.build.modules) !== JSON.stringify(DEFAULTS.build.modules),
    },
    {
      category: 'Platform Build',
      name: 'Tech lead salary (Pilot M4-M6)',
      base: `RM${DEFAULTS.build.techLeadSalary}/mo`,
      current: `RM${inputs.build.techLeadSalary}/mo`,
      changed: inputs.build.techLeadSalary !== DEFAULTS.build.techLeadSalary,
    },
    {
      category: 'Platform Build',
      name: 'Developer salary (Pilot M4-M6)',
      base: `RM${DEFAULTS.build.developerSalary}/mo`,
      current: `RM${inputs.build.developerSalary}/mo`,
      changed: inputs.build.developerSalary !== DEFAULTS.build.developerSalary,
    },
    {
      category: 'Platform Build',
      name: 'Tech lead share after launch (M4-M6)',
      base: formatPercent(DEFAULTS.build.techLeadShareAfterLaunch, 0),
      current: formatPercent(inputs.build.techLeadShareAfterLaunch, 0),
      changed: inputs.build.techLeadShareAfterLaunch !== DEFAULTS.build.techLeadShareAfterLaunch,
    },
    {
      category: 'Platform Build',
      name: 'Security review and penetration test (M1-M6)',
      base: DEFAULTS.build.securityReview.map((v) => `RM${v}`).join(', '),
      current: inputs.build.securityReview.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.securityReview) !== JSON.stringify(DEFAULTS.build.securityReview),
    },
    {
      category: 'Platform Build',
      name: 'Cloud hosting (M1-M6)',
      base: DEFAULTS.build.cloudHosting.map((v) => `RM${v}`).join(', '),
      current: inputs.build.cloudHosting.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.cloudHosting) !== JSON.stringify(DEFAULTS.build.cloudHosting),
    },
    {
      category: 'Platform Build',
      name: 'AI coding tools (M1-M6)',
      base: DEFAULTS.build.aiCodingTools.map((v) => `RM${v}`).join(', '),
      current: inputs.build.aiCodingTools.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.aiCodingTools) !== JSON.stringify(DEFAULTS.build.aiCodingTools),
    },
    {
      category: 'Platform Build',
      name: 'AI model usage (testing & pilot M1-M6)',
      base: DEFAULTS.build.aiModelUsage.map((v) => `RM${v}`).join(', '),
      current: inputs.build.aiModelUsage.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.aiModelUsage) !== JSON.stringify(DEFAULTS.build.aiModelUsage),
    },
    {
      category: 'Platform Build',
      name: 'UI kit (M1-M6)',
      base: DEFAULTS.build.uiKit.map((v) => `RM${v}`).join(', '),
      current: inputs.build.uiKit.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.uiKit) !== JSON.stringify(DEFAULTS.build.uiKit),
    },
    {
      category: 'Platform Build',
      name: 'Payment gateway set-up (M1-M6)',
      base: DEFAULTS.build.paymentGatewaySetup.map((v) => `RM${v}`).join(', '),
      current: inputs.build.paymentGatewaySetup.map((v) => `RM${v}`).join(', '),
      changed: JSON.stringify(inputs.build.paymentGatewaySetup) !== JSON.stringify(DEFAULTS.build.paymentGatewaySetup),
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
    <div className="w-full overflow-hidden rounded-2xl border border-subtle bg-surface shadow-xs">
      <div className="flex items-center justify-between border-b border-subtle px-5 py-3.5 bg-subtle/40">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-ink">
            Model Assumptions & Parameters Audit
          </h3>
          <p className="text-xs text-ink-muted">
            Current configuration compared with official Base spreadsheet defaults
          </p>
        </div>
        <div className="text-xs font-sans">
          {changedCount === 0 ? (
            <span className="text-ink font-medium">
              Matches Base Defaults
            </span>
          ) : (
            <span className="text-accent font-medium font-mono-numbers">
              {changedCount} driver{changedCount > 1 ? 's' : ''} modified from Base
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-subtle bg-subtle/60 text-ink">
              <th className="py-3 px-3.5 font-semibold font-sans">Category</th>
              <th className="py-3 px-3.5 font-semibold font-sans">Driver / Lever</th>
              <th className="py-3 px-3.5 font-semibold font-sans">Base Default</th>
              <th className="py-3 px-3.5 font-semibold text-right font-sans">Active Value</th>
              <th className="py-3 px-3.5 font-semibold text-center font-sans w-24">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle/50">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={`hover:bg-subtle/30 transition-colors ${
                  row.changed ? 'bg-accent/5' : ''
                }`}
              >
                <td className="py-2.5 px-3.5 text-ink-muted font-medium">
                  {row.category}
                </td>
                <td className="py-2.5 px-3.5 text-ink font-medium">
                  {row.name}
                </td>
                <td className="py-2.5 px-3.5 text-ink-muted font-mono-numbers">{row.base}</td>
                <td
                  className={`py-2.5 px-3.5 text-right font-mono-numbers font-medium ${
                    row.changed
                      ? 'text-accent font-semibold'
                      : 'text-ink'
                  }`}
                >
                  {row.current}
                </td>
                <td className="py-2.5 px-3.5 text-center">
                  {row.changed ? (
                    <span className="text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded-full font-medium">
                      Modified
                    </span>
                  ) : (
                    <span className="text-[10px] text-ink-muted">Default</span>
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
