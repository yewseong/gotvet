import React, { useState } from 'react';
import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import { DEFAULTS } from '../../engine/engine';
import { SimulationInputs } from '../../engine/types';
import { SliderWithInput } from './SliderWithInput';
import { YearGridInput } from './YearGridInput';
import { MonthGridInput } from './MonthGridInput';
import { InfoTooltip } from './InfoTooltip';
import { formatCurrency } from '../../utils/urlState';

interface InputPanelProps {
  inputs: SimulationInputs;
  onChange: (newInputs: SimulationInputs) => void;
  onReset: () => void;
  buildTotal?: number;
  showBuildModule?: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  inputs,
  onChange,
  onReset,
  buildTotal = 133200,
  showBuildModule = true,
}) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    growth: true,
    students: true,
    pricing: true,
    repayment: false,
    reactivation: false,
    team: false,
    operating: false,
    build: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const updateRevenue = <K extends keyof SimulationInputs['revenue']>(
    key: K,
    val: SimulationInputs['revenue'][K]
  ) => {
    onChange({
      ...inputs,
      revenue: {
        ...inputs.revenue,
        [key]: val,
      },
    });
  };

  const updateCosts = <K extends keyof SimulationInputs['costs']>(
    key: K,
    val: SimulationInputs['costs'][K]
  ) => {
    onChange({
      ...inputs,
      costs: {
        ...inputs.costs,
        [key]: val,
      },
    });
  };

  const updateBuild = <K extends keyof SimulationInputs['build']>(
    key: K,
    val: SimulationInputs['build'][K]
  ) => {
    onChange({
      ...inputs,
      build: {
        ...inputs.build,
        [key]: val,
      },
    });
  };

  const centreTargetsWarning = inputs.revenue.centreTargets.some((val, idx) => {
    if (idx === 0) return false;
    return val < inputs.revenue.centreTargets[idx - 1];
  })
    ? 'Note: Active centres decrease year-over-year, treated as centre exits.'
    : undefined;

  return (
    <div className="flex h-full flex-col bg-bg border-r border-subtle">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-subtle px-5 py-3.5 bg-surface/80 backdrop-blur-md">
        <div>
          <h2 className="text-[13px] font-semibold text-ink tracking-tight">
            Drivers & Assumptions
          </h2>
          <p className="text-[11px] text-ink-muted">
            Adjust growth, unit pricing, cohorts & costs
          </p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 rounded-full border border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-subtle/50 transition-all active:scale-95 cursor-pointer"
          title="Reset all drivers to Base spreadsheet defaults"
        >
          <RotateCcw className="w-3 h-3 text-ink-muted" />
          <span>Reset</span>
        </button>
      </div>

      {/* Scrollable sections */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* 1. Growth */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('growth')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>1. Growth & TVET Network</span>
            {openSections.growth ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.growth && (
            <div className="px-3.5 pb-3 border-t border-subtle/50">
              <SliderWithInput
                label="Centres Month 1"
                value={inputs.revenue.centresMonth1}
                defaultValue={DEFAULTS.revenue.centresMonth1}
                min={0}
                max={20}
                step={1}
                unit="centres"
                tooltip="Centres joining in month 1 of operations"
                onChange={(v) => updateRevenue('centresMonth1', v)}
              />
              <YearGridInput
                label="Active Centres Year-End (Y1-Y5)"
                values={inputs.revenue.centreTargets}
                defaultValues={DEFAULTS.revenue.centreTargets}
                min={0}
                max={300}
                step={1}
                unit="centres"
                tooltip="About 22% of the ~306 active PTPK centres in Malaysia by Year 5 (70 centres)"
                warning={centreTargetsWarning}
                onChange={(vals) => updateRevenue('centreTargets', vals)}
              />
            </div>
          )}
        </div>

        {/* 2. Students & Repayment */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('students')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>2. Students & Repayment Cohorts</span>
            {openSections.students ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.students && (
            <div className="px-3.5 pb-3 border-t border-subtle/50">
              <SliderWithInput
                label="Students Per Intake"
                value={inputs.revenue.studentsPerIntake}
                defaultValue={DEFAULTS.revenue.studentsPerIntake}
                min={10}
                max={150}
                step={1}
                unit="students"
                tooltip="Based on PTPK data: ~22,000 loans approved Jan–Aug 2025 across ~306 active centres (~105-110 new students/centre/year)"
                onChange={(v) => updateRevenue('studentsPerIntake', v)}
              />

              <div className="py-2.5 border-b border-subtle/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="font-medium text-ink">Intakes Per Year</span>
                  <InfoTooltip text="Fixed at 2 intakes/year in v1 model specification" />
                </div>
                <span className="font-mono-numbers text-ink-muted font-medium bg-subtle/60 px-2.5 py-0.5 rounded-full text-xs">
                  2 (Locked in v1)
                </span>
              </div>

              <SliderWithInput
                label="Programme Length"
                value={inputs.revenue.programmeMonths}
                defaultValue={DEFAULTS.revenue.programmeMonths}
                min={6}
                max={36}
                step={6}
                unit="months"
                tooltip="Programme duration before completion (must be multiple of 6 months)"
                onChange={(v) => updateRevenue('programmeMonths', v)}
              />

              <SliderWithInput
                label="Grace Period"
                value={inputs.revenue.graceMonths}
                defaultValue={DEFAULTS.revenue.graceMonths}
                min={0}
                max={12}
                step={6}
                unit="months"
                tooltip="PTPK school leavers start repaying 6 months after completing"
                onChange={(v) => updateRevenue('graceMonths', v)}
              />

              <SliderWithInput
                label="Completion Rate"
                value={inputs.revenue.completionRate}
                defaultValue={DEFAULTS.revenue.completionRate}
                min={50}
                max={100}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="Share of students who finish programme successfully"
                onChange={(v) => updateRevenue('completionRate', v)}
              />

              <SliderWithInput
                label="PTPK Loan Share"
                value={inputs.revenue.ptpkShare}
                defaultValue={DEFAULTS.revenue.ptpkShare}
                min={0}
                max={100}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="Share of enrolled students funded via PTPK loans"
                onChange={(v) => updateRevenue('ptpkShare', v)}
              />

              <SliderWithInput
                label="Monthly Instalment"
                value={inputs.revenue.instalment}
                defaultValue={DEFAULTS.revenue.instalment}
                min={50}
                max={400}
                step={5}
                unit="RM"
                tooltip="Average loan ~RM15,500 repaid over up to 120 months at 3% admin charge"
                onChange={(v) => updateRevenue('instalment', v)}
              />

              <SliderWithInput
                label="Past Cohorts Brought"
                value={inputs.revenue.pastCohorts}
                defaultValue={DEFAULTS.revenue.pastCohorts}
                min={0}
                max={4}
                step={1}
                unit="cohorts"
                tooltip="Past cohorts already in repayment brought on when a centre joins (max 4)"
                onChange={(v) => updateRevenue('pastCohorts', v)}
              />

              <SliderWithInput
                label="Alumni Repayment Factor"
                value={inputs.revenue.alumniFactor}
                defaultValue={DEFAULTS.revenue.alumniFactor}
                min={0}
                max={100}
                step={5}
                unit="%"
                isPercent={true}
                tooltip="Repayment-rate discount factor for past graduates already in repayment"
                onChange={(v) => updateRevenue('alumniFactor', v)}
              />
            </div>
          )}
        </div>

        {/* 3. Pricing & Monetization */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('pricing')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>3. Pricing & Monetization</span>
            {openSections.pricing ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.pricing && (
            <div className="px-3.5 pb-3 border-t border-subtle/50">
              <SliderWithInput
                label="Base Collection Fee Rate"
                value={inputs.revenue.baseFeeRate}
                defaultValue={DEFAULTS.revenue.baseFeeRate}
                min={0}
                max={15}
                step={0.5}
                unit="%"
                isPercent={true}
                tooltip="5% of all loan repayments collected through the platform (paid by PTPK)"
                onChange={(v) => updateRevenue('baseFeeRate', v)}
              />

              <SliderWithInput
                label="Uplift Fee Rate"
                value={inputs.revenue.upliftFeeRate}
                defaultValue={DEFAULTS.revenue.upliftFeeRate}
                min={0}
                max={40}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="15% of loan repayments collected above baseline rate (paid by PTPK)"
                onChange={(v) => updateRevenue('upliftFeeRate', v)}
              />

              {/* Centre Pricing Model Toggle */}
              <div className="py-2.5 border-b border-subtle/50">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-ink">
                    Centre Pricing Model
                  </span>
                  <InfoTooltip text="Choose between flat monthly software fee per active centre or per-enrolled-student fee" />
                </div>
                <div className="grid grid-cols-2 gap-1 rounded-full bg-subtle/60 p-1">
                  <button
                    type="button"
                    onClick={() => updateRevenue('centrePricing', 1)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 cursor-pointer ${
                      inputs.revenue.centrePricing === 1
                        ? 'bg-accent text-white shadow-xs'
                        : 'text-ink hover:text-ink-muted'
                    }`}
                  >
                    Flat RM/Month
                  </button>
                  <button
                    type="button"
                    onClick={() => updateRevenue('centrePricing', 2)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 cursor-pointer ${
                      inputs.revenue.centrePricing === 2
                        ? 'bg-accent text-white shadow-xs'
                        : 'text-ink hover:text-ink-muted'
                    }`}
                  >
                    Per New Student
                  </button>
                </div>
              </div>

              {inputs.revenue.centrePricing === 1 ? (
                <SliderWithInput
                  label="Flat Centre Fee"
                  value={inputs.revenue.flatCentreFee}
                  defaultValue={DEFAULTS.revenue.flatCentreFee}
                  min={0}
                  max={5000}
                  step={50}
                  unit="RM/mo"
                  tooltip="Fixed monthly fee charged per active TVET centre"
                  onChange={(v) => updateRevenue('flatCentreFee', v)}
                />
              ) : (
                <SliderWithInput
                  label="Fee Per New PTPK Student"
                  value={inputs.revenue.perStudentFee}
                  defaultValue={DEFAULTS.revenue.perStudentFee}
                  min={0}
                  max={500}
                  step={5}
                  unit="RM"
                  tooltip="Fee per new PTPK-funded student enrolled (RM110 default)"
                  onChange={(v) => updateRevenue('perStudentFee', v)}
                />
              )}

              <SliderWithInput
                label="Placement Fee"
                value={inputs.revenue.placementFee}
                defaultValue={DEFAULTS.revenue.placementFee}
                min={0}
                max={2000}
                step={50}
                unit="RM/hire"
                tooltip="RM500 per graduate placed into employer jobs (paid by employers)"
                onChange={(v) => updateRevenue('placementFee', v)}
              />

              <SliderWithInput
                label="Graduate Placement Rate"
                value={inputs.revenue.placedShare}
                defaultValue={DEFAULTS.revenue.placedShare}
                min={0}
                max={100}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="Share of TVET graduates placed in jobs with payroll deduction (default 85%)"
                onChange={(v) => updateRevenue('placedShare', v)}
              />
            </div>
          )}
        </div>

        {/* 4. Stepped Baseline & Repayment */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('repayment')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>4. Stepped Baseline & Repayment</span>
            {openSections.repayment ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.repayment && (
            <div className="px-3.5 pb-3 border-t border-subtle/50 text-xs">
              <p className="text-[11px] text-ink-muted py-2">
                Contractual stepped baseline (42% / 37% / 32%) vs platform performance rate
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="border-b border-subtle text-ink-muted">
                      <th className="py-1">Year</th>
                      <th className="py-1 text-right">Baseline</th>
                      <th className="py-1 text-right">Platform</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-subtle/40 font-mono-numbers">
                    {[0, 1, 2, 3, 4, 5].map((idx) => {
                      const yrLabel = idx === 5 ? 'Yr 6+' : `Yr ${idx + 1}`;
                      return (
                        <tr key={idx}>
                          <td className="py-1.5 font-sans text-ink">
                            {yrLabel}
                          </td>
                          <td className="py-1.5 text-right">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              step={1}
                              value={+(inputs.revenue.baseline[idx] * 100).toFixed(0)}
                              onChange={(e) => {
                                const next = [...inputs.revenue.baseline] as [
                                  number,
                                  number,
                                  number,
                                  number,
                                  number,
                                  number,
                                ];
                                next[idx] = parseFloat(e.target.value) / 100;
                                updateRevenue('baseline', next);
                              }}
                              className="w-14 rounded-lg border border-subtle bg-bg px-1 py-0.5 text-right text-xs text-ink focus:border-accent focus:bg-surface"
                            />
                            <span className="ml-1 text-ink-muted">%</span>
                          </td>
                          <td className="py-1.5 text-right">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              step={1}
                              value={+(inputs.revenue.platformRate[idx] * 100).toFixed(0)}
                              onChange={(e) => {
                                const next = [...inputs.revenue.platformRate] as [
                                  number,
                                  number,
                                  number,
                                  number,
                                  number,
                                  number,
                                ];
                                next[idx] = parseFloat(e.target.value) / 100;
                                updateRevenue('platformRate', next);
                              }}
                              className="w-14 rounded-lg border border-subtle bg-bg px-1 py-0.5 text-right text-xs font-semibold text-accent focus:border-accent focus:bg-surface"
                            />
                            <span className="ml-1 text-ink-muted">%</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* 5. Reactivation */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('reactivation')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>5. Reactivation of Non-Paying Borrowers</span>
            {openSections.reactivation ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.reactivation && (
            <div className="px-3.5 pb-3 border-t border-subtle/50">
              <SliderWithInput
                label="Reactivation Fee Rate"
                value={inputs.revenue.reactivationFeeRate}
                defaultValue={DEFAULTS.revenue.reactivationFeeRate}
                min={0}
                max={40}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="20% fee on repayments from PTPK's existing non-paying borrowers enrolled on payroll deduction"
                onChange={(v) => updateRevenue('reactivationFeeRate', v)}
              />
              <YearGridInput
                label="Paying Reactivated Borrowers (Y1-Y5)"
                values={inputs.revenue.reactivatedTargets}
                defaultValues={DEFAULTS.revenue.reactivatedTargets}
                min={0}
                max={50000}
                step={50}
                unit="borrowers"
                tooltip="About 2% of PTPK's ~200,000 non-paying borrowers reactivated by Y5 (4,000 borrowers)"
                onChange={(vals) => updateRevenue('reactivatedTargets', vals)}
              />
            </div>
          )}
        </div>

        {/* 6. Team & Staff Plan */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('team')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>6. Team & Headcount Plan</span>
            {openSections.team ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.team && (
            <div className="px-3.5 pb-3 border-t border-subtle/50 text-xs">
              <SliderWithInput
                label="Employer Statutory Rate"
                value={inputs.costs.statutoryRate}
                defaultValue={DEFAULTS.costs.statutoryRate}
                min={0}
                max={30}
                step={1}
                unit="%"
                isPercent={true}
                tooltip="EPF, SOCSO, and EIS employer statutory contributions (default 15%)"
                onChange={(v) => updateCosts('statutoryRate', v)}
              />

              <YearGridInput
                label="Founder & Tech Market Pay Phase-In"
                values={inputs.costs.marketPayPhaseIn}
                defaultValues={DEFAULTS.costs.marketPayPhaseIn}
                isPercent={true}
                step={5}
                unit="%"
                tooltip="Phase-in rate (0%, 50%, 100%, 100%, 100%) applied to first 5 tech & founder roles' market cost"
                onChange={(vals) => updateCosts('marketPayPhaseIn', vals)}
              />

              <div className="mt-3">
                <span className="font-semibold text-ink block mb-1">
                  Role Headcount & Salary Matrix
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left">
                    <thead>
                      <tr className="border-b border-subtle text-ink-muted">
                        <th className="py-1">Role</th>
                        <th className="py-1 text-right">Paid</th>
                        <th className="py-1 text-right">Market</th>
                        <th className="py-1 text-center">Y1-Y5</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-subtle/40 font-mono-numbers">
                      {inputs.costs.roles.map((role, rIdx) => (
                        <tr key={rIdx}>
                          <td className="py-1.5 font-sans pr-2 max-w-[120px] truncate text-ink" title={role.name}>
                            {role.name}
                            {role.field && <span className="ml-1 text-[9px] text-accent">(field)</span>}
                          </td>
                          <td className="py-1.5 text-right">
                            <input
                              type="number"
                              min={0}
                              max={50000}
                              step={500}
                              value={role.salary}
                              onChange={(e) => {
                                const nextRoles = [...inputs.costs.roles];
                                nextRoles[rIdx] = { ...role, salary: parseFloat(e.target.value) || 0 };
                                updateCosts('roles', nextRoles);
                              }}
                              className="w-14 rounded-lg border border-subtle px-1 py-0.5 text-right text-xs bg-bg text-ink focus:border-accent focus:bg-surface"
                            />
                          </td>
                          <td className="py-1.5 text-right">
                            <input
                              type="number"
                              min={0}
                              max={50000}
                              step={500}
                              value={role.market}
                              disabled={rIdx >= 5}
                              onChange={(e) => {
                                const nextRoles = [...inputs.costs.roles];
                                nextRoles[rIdx] = { ...role, market: parseFloat(e.target.value) || 0 };
                                updateCosts('roles', nextRoles);
                              }}
                              className={`w-14 rounded-lg border border-subtle px-1 py-0.5 text-right text-xs bg-bg text-ink focus:border-accent focus:bg-surface ${
                                rIdx >= 5 ? 'opacity-30 bg-subtle/20' : ''
                              }`}
                            />
                          </td>
                          <td className="py-1.5 text-center">
                            <div className="flex items-center justify-center gap-0.5">
                              {role.heads.map((h, hIdx) => (
                                <input
                                  key={hIdx}
                                  type="number"
                                  min={0}
                                  max={30}
                                  step={1}
                                  value={h}
                                  onChange={(e) => {
                                    const nextHeads = [...role.heads] as [
                                      number,
                                      number,
                                      number,
                                      number,
                                      number,
                                    ];
                                    nextHeads[hIdx] = parseInt(e.target.value) || 0;
                                    const nextRoles = [...inputs.costs.roles];
                                    nextRoles[rIdx] = { ...role, heads: nextHeads };
                                    updateCosts('roles', nextRoles);
                                  }}
                                  className="w-6 rounded border border-subtle py-0.5 text-center text-[10px] bg-bg text-ink focus:border-accent focus:bg-surface"
                                />
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 7. Operating Costs */}
        <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
          <button
            onClick={() => toggleSection('operating')}
            className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
          >
            <span>7. Operating Costs & PTPK Delay</span>
            {openSections.operating ? <ChevronDown className="w-4 h-4 text-ink-muted" /> : <ChevronRight className="w-4 h-4 text-ink-muted" />}
          </button>
          {openSections.operating && (
            <div className="px-3.5 pb-3 border-t border-subtle/50">
              <SliderWithInput
                label="PTPK Payment Timing Delay"
                value={inputs.costs.ptpkPaymentDelayMonths}
                defaultValue={DEFAULTS.costs.ptpkPaymentDelayMonths}
                min={0}
                max={6}
                step={1}
                unit="months"
                tooltip="Government payment timing assumption on collection & reactivation fees (default 2 months)"
                onChange={(v) => updateCosts('ptpkPaymentDelayMonths', v)}
              />

              <YearGridInput
                label="Cloud Hosting & Software Tools"
                values={inputs.costs.cloudPerMonth}
                defaultValues={DEFAULTS.costs.cloudPerMonth}
                unit="RM/mo"
                step={100}
                tooltip="Monthly AWS, GCP, SaaS tools expense by year"
                onChange={(vals) => updateCosts('cloudPerMonth', vals)}
              />

              <YearGridInput
                label="Office and utilities"
                values={inputs.costs.officePerMonth}
                defaultValues={DEFAULTS.costs.officePerMonth}
                unit="RM/month"
                min={0}
                max={50000}
                step={500}
                tooltip="Monthly office rental, utilities, and general facility overheads"
                onChange={(vals) => updateCosts('officePerMonth', vals)}
              />

              <YearGridInput
                label="Centre Marketing & Events"
                values={inputs.costs.centreMarketingPerYear}
                defaultValues={DEFAULTS.costs.centreMarketingPerYear}
                unit="RM/yr"
                step={5000}
                tooltip="Institutional marketing and partner summits"
                onChange={(vals) => updateCosts('centreMarketingPerYear', vals)}
              />

              <YearGridInput
                label="Legal, Audit & Compliance"
                values={inputs.costs.legalPerYear}
                defaultValues={DEFAULTS.costs.legalPerYear}
                unit="RM/yr"
                step={5000}
                tooltip="Annual legal, statutory audit, and regulatory fees"
                onChange={(vals) => updateCosts('legalPerYear', vals)}
              />

              <YearGridInput
                label="Referred Share of Active Centres"
                values={inputs.costs.referredShare}
                defaultValues={DEFAULTS.costs.referredShare}
                isPercent={true}
                step={5}
                unit="%"
                tooltip="Share of centres brought via partner referral networks"
                onChange={(vals) => updateCosts('referredShare', vals)}
              />

              <YearGridInput
                label="Average referral commission rate (on centre fees)"
                values={inputs.costs.referralRate}
                defaultValues={DEFAULTS.costs.referralRate}
                isPercent={true}
                min={0}
                max={50}
                step={1}
                unit="%"
                tooltip="Average referral commission rate (on centre fees)"
                onChange={(vals) => updateCosts('referralRate', vals)}
              />

              <YearGridInput
                label="Sales Commission Per New Centre"
                values={inputs.costs.salesCommissionPerCentre}
                defaultValues={DEFAULTS.costs.salesCommissionPerCentre}
                unit="RM"
                step={50}
                tooltip="Commission paid to sales exec per new centre signed"
                onChange={(vals) => updateCosts('salesCommissionPerCentre', vals)}
              />

              <YearGridInput
                label="Student Ads Per Intake Per Centre"
                values={inputs.costs.adsPerIntakePerCentre}
                defaultValues={DEFAULTS.costs.adsPerIntakePerCentre}
                unit="RM"
                step={100}
                tooltip="Digital advertising spent per intake per active centre"
                onChange={(vals) => updateCosts('adsPerIntakePerCentre', vals)}
              />

              <YearGridInput
                label="Borrower Messaging & eKYC"
                values={inputs.costs.messagingPerBorrower}
                defaultValues={DEFAULTS.costs.messagingPerBorrower}
                unit="RM/mo"
                step={0.1}
                tooltip="WhatsApp/SMS reminder messages and electronic KYC identity checks per borrower"
                onChange={(vals) => updateCosts('messagingPerBorrower', vals)}
              />

              <YearGridInput
                label="Travel Per Field Staff"
                values={inputs.costs.travelPerFieldStaff}
                defaultValues={DEFAULTS.costs.travelPerFieldStaff}
                unit="RM/mo"
                step={50}
                tooltip="Travel allowance per field staff role (Sales, Onboarding, Partnerships)"
                onChange={(vals) => updateCosts('travelPerFieldStaff', vals)}
              />

              <YearGridInput
                label="Payment Gateway Processing Fee"
                values={inputs.costs.paymentFeeRate}
                defaultValues={DEFAULTS.costs.paymentFeeRate}
                isPercent={true}
                step={0.1}
                unit="%"
                tooltip="Merchant processing fees on centre payments (default 1.5%)"
                onChange={(vals) => updateCosts('paymentFeeRate', vals)}
              />
            </div>
          )}
        </div>

        {/* 8. Platform Build */}
        {showBuildModule && (() => {
          const b = inputs.build;
          const c = inputs.costs;
          const moduleTotal = b.modules.reduce((a, m) => a + m.budget, 0);
          const pilotTeamMonthly =
            (b.developerSalary + b.techLeadSalary * b.techLeadShareAfterLaunch) * (1 + c.statutoryRate);
          const subtotalMonthly = [0, 1, 2, 3, 4, 5].map(
            (i) =>
              (i < 3 ? moduleTotal / 3 : pilotTeamMonthly) +
              b.securityReview[i] +
              b.cloudHosting[i] +
              b.aiCodingTools[i] +
              b.aiModelUsage[i] +
              b.uiKit[i] +
              b.paymentGatewaySetup[i]
          );
          const subtotalSum = subtotalMonthly.reduce((a, v) => a + v, 0);
          const capFactor = subtotalSum > 0 ? Math.max(b.projectCap / subtotalSum - 1, 0) : 0;
          const buildMonthlyCalc = subtotalMonthly.map(
            (v, i) => v * (1 + capFactor) - b.cloudHosting[i]
          );
          const buildContingency = subtotalSum * capFactor;
          const buildProjectTotal = subtotalSum + buildContingency;
          const cloudHostingTotal = b.cloudHosting.reduce((a, v) => a + v, 0);
          const buildCostAdded = buildMonthlyCalc.reduce((a, v) => a + v, 0);
          const isOverCap = subtotalSum > b.projectCap;
          const overCapAmount = subtotalSum - b.projectCap;

          return (
            <div className="rounded-2xl border border-subtle bg-surface shadow-xs overflow-hidden">
              <button
                onClick={() => toggleSection('build')}
                className="flex w-full items-center justify-between p-3.5 text-left font-semibold text-xs text-ink cursor-pointer"
              >
                <span>8. Platform Build (Months 1–6)</span>
                {openSections.build ? (
                  <ChevronDown className="w-4 h-4 text-ink-muted" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-ink-muted" />
                )}
              </button>
              {openSections.build && (
                <div className="px-3.5 pb-3 border-t border-subtle/50 space-y-3">
                  <SliderWithInput
                    label="Total project cost cap"
                    value={inputs.build.projectCap}
                    defaultValue={DEFAULTS.build.projectCap}
                    min={0}
                    max={500000}
                    step={1000}
                    unit="RM"
                    tooltip="Total contract cap on initial 6-month product build"
                    onChange={(v) => updateBuild('projectCap', v)}
                  />

                  {/* Module Budget Table */}
                  <div className="py-2.5 border-b border-subtle/50">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-ink">Module Budgets</span>
                      <span className="text-[11px] text-ink-muted">Months 1–3</span>
                    </div>
                    <div className="rounded-xl border border-subtle overflow-hidden bg-bg">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-subtle bg-subtle/40 text-ink-muted text-[11px]">
                            <th className="py-1.5 px-2.5 font-medium">Module</th>
                            <th className="py-1.5 px-2.5 text-right font-medium">Budget (RM)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-subtle/40 font-mono-numbers">
                          {b.modules.map((m, idx) => (
                            <tr key={idx} className="hover:bg-subtle/20 transition-colors">
                              <td className="py-1.5 px-2.5 text-ink font-sans text-xs">
                                {m.name}
                              </td>
                              <td className="py-1.5 px-2.5 text-right">
                                <input
                                  type="number"
                                  min={0}
                                  max={200000}
                                  step={50}
                                  value={m.budget}
                                  onChange={(e) => {
                                    const next = b.modules.map((mod, i) =>
                                      i === idx ? { ...mod, budget: parseFloat(e.target.value) || 0 } : mod
                                    );
                                    updateBuild('modules', next);
                                  }}
                                  className="w-20 rounded-lg border border-subtle bg-surface px-1.5 py-0.5 text-right font-mono-numbers text-xs text-ink focus:border-accent focus:bg-surface focus:outline-hidden"
                                />
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-subtle/30 font-semibold border-t border-subtle">
                            <td className="py-2 px-2.5 text-ink font-sans text-xs">Total Module Budget</td>
                            <td className="py-2 px-2.5 text-right font-mono-numbers text-ink text-xs">
                              {formatCurrency(moduleTotal, 0)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-ink-muted mt-1.5 italic">Spread evenly over months 1–3.</p>
                  </div>

                  {/* Pilot team, months 4–6 */}
                  <div className="py-2.5 border-b border-subtle/50">
                    <div className="text-xs font-semibold text-ink mb-1">Pilot team, months 4–6</div>
                    <SliderWithInput
                      label="Tech Lead Salary"
                      value={inputs.build.techLeadSalary}
                      defaultValue={DEFAULTS.build.techLeadSalary}
                      min={5000}
                      max={25000}
                      step={500}
                      unit="RM/mo"
                      tooltip="Tech lead salary during pilot team months 4–6"
                      onChange={(v) => updateBuild('techLeadSalary', v)}
                    />

                    <SliderWithInput
                      label="Developer Salary"
                      value={inputs.build.developerSalary}
                      defaultValue={DEFAULTS.build.developerSalary}
                      min={4000}
                      max={15000}
                      step={500}
                      unit="RM/mo"
                      tooltip="Full-stack developer salary during pilot months 4–6"
                      onChange={(v) => updateBuild('developerSalary', v)}
                    />

                    <SliderWithInput
                      label="Tech Lead Share (M4-M6)"
                      value={inputs.build.techLeadShareAfterLaunch}
                      defaultValue={DEFAULTS.build.techLeadShareAfterLaunch}
                      min={0}
                      max={50}
                      step={5}
                      unit="%"
                      isPercent={true}
                      tooltip="Share of Tech Lead time allocated in months 4–6 (default 15%)"
                      onChange={(v) => updateBuild('techLeadShareAfterLaunch', v)}
                    />
                  </div>

                  {/* Month Grids */}
                  <MonthGridInput
                    label="Security review and penetration test"
                    values={inputs.build.securityReview}
                    defaultValues={DEFAULTS.build.securityReview}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="Third-party penetration testing and security audit"
                    onChange={(vals) => updateBuild('securityReview', vals)}
                  />

                  <MonthGridInput
                    label="Cloud hosting"
                    values={inputs.build.cloudHosting}
                    defaultValues={DEFAULTS.build.cloudHosting}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="Already in operating costs; subtracted from the build line"
                    onChange={(vals) => updateBuild('cloudHosting', vals)}
                  />

                  <MonthGridInput
                    label="AI coding tools"
                    values={inputs.build.aiCodingTools}
                    defaultValues={DEFAULTS.build.aiCodingTools}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="AI coding assistant tools over Months 1–6"
                    onChange={(vals) => updateBuild('aiCodingTools', vals)}
                  />

                  <MonthGridInput
                    label="AI model usage"
                    values={inputs.build.aiModelUsage}
                    defaultValues={DEFAULTS.build.aiModelUsage}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="LLM API and inference usage during build, testing and pilot"
                    onChange={(vals) => updateBuild('aiModelUsage', vals)}
                  />

                  <MonthGridInput
                    label="UI kit"
                    values={inputs.build.uiKit}
                    defaultValues={DEFAULTS.build.uiKit}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="Commercial UI component libraries and design assets"
                    onChange={(vals) => updateBuild('uiKit', vals)}
                  />

                  <MonthGridInput
                    label="Payment gateway set-up"
                    values={inputs.build.paymentGatewaySetup}
                    defaultValues={DEFAULTS.build.paymentGatewaySetup}
                    unit="RM"
                    min={0}
                    max={50000}
                    step={5}
                    tooltip="Payment gateway onboarding, merchant account setup and escrow integration"
                    onChange={(vals) => updateBuild('paymentGatewaySetup', vals)}
                  />

                  {/* Over-cap warning */}
                  {isOverCap && (
                    <div className="mt-2 text-[11px] text-warning bg-warning/10 border border-warning/20 p-2.5 rounded-xl font-medium">
                      Build costs exceed the cap by RM {Math.round(overCapAmount).toLocaleString()}; contingency is zero.
                    </div>
                  )}

                  {/* Summary under Section 8 */}
                  <div className="mt-3 rounded-xl border border-subtle bg-subtle/30 p-3.5 space-y-2 text-xs">
                    <div className="font-semibold text-ink border-b border-subtle/50 pb-1.5">
                      Platform Build Summary
                    </div>
                    <div className="flex justify-between items-center text-ink-muted">
                      <span>Subtotal</span>
                      <span className="font-mono-numbers text-ink">{formatCurrency(subtotalSum, 0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-ink-muted">
                      <span>Contingency (balance to cap)</span>
                      <span className="font-mono-numbers text-ink">{formatCurrency(buildContingency, 0)}</span>
                    </div>
                    <div className="flex justify-between items-center font-medium text-ink pt-1 border-t border-subtle/40">
                      <span>Total project cost</span>
                      <span className="font-mono-numbers">{formatCurrency(buildProjectTotal, 0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-ink-muted">
                      <span>Less cloud</span>
                      <span className="font-mono-numbers text-negative">−{formatCurrency(cloudHostingTotal, 0)}</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-ink pt-2 border-t border-subtle text-sm">
                      <span>Build cost added to projection</span>
                      <span className="font-mono-numbers text-accent">{formatCurrency(buildCostAdded, 0)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
};
