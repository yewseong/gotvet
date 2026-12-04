import { cloneInputs, simulate } from './engine';
import { SimulationInputs } from './types';

export interface SensitivityItem {
  id: string;
  name: string;
  baseValueLabel: string;
  lowValueLabel: string;
  highValueLabel: string;
  lowProfit: number;
  highProfit: number;
  lowDelta: number; // profit change in RM
  highDelta: number; // profit change in RM
  swing: number; // abs(high - low)
}

export function computeSensitivity(baseInputs: SimulationInputs): SensitivityItem[] {
  const baseResult = simulate(baseInputs);
  const baseProfit = baseResult.kpis.total5YearProfit;

  const drivers: Array<{
    id: string;
    name: string;
    baseValueLabel: string;
    lowValueLabel: string;
    highValueLabel: string;
    apply: (inputs: SimulationInputs, factor: number) => void;
  }> = [
    {
      id: 'studentsPerIntake',
      name: 'Students Per Intake',
      baseValueLabel: `${baseInputs.revenue.studentsPerIntake} students`,
      lowValueLabel: `${Math.round(baseInputs.revenue.studentsPerIntake * 0.8)} (-20%)`,
      highValueLabel: `${Math.round(baseInputs.revenue.studentsPerIntake * 1.2)} (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.studentsPerIntake = Math.max(1, Math.round(inp.revenue.studentsPerIntake * factor));
      },
    },
    {
      id: 'centreTargets',
      name: 'Centres Ramp (Y1-Y5)',
      baseValueLabel: `Y5: ${baseInputs.revenue.centreTargets[4]} centres`,
      lowValueLabel: `Y5: ${Math.round(baseInputs.revenue.centreTargets[4] * 0.8)} (-20%)`,
      highValueLabel: `Y5: ${Math.round(baseInputs.revenue.centreTargets[4] * 1.2)} (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.centreTargets = inp.revenue.centreTargets.map((t) =>
          Math.max(1, Math.round(t * factor))
        ) as [number, number, number, number, number];
      },
    },
    {
      id: 'instalment',
      name: 'Monthly Instalment',
      baseValueLabel: `RM${baseInputs.revenue.instalment}`,
      lowValueLabel: `RM${Math.round(baseInputs.revenue.instalment * 0.8)} (-20%)`,
      highValueLabel: `RM${Math.round(baseInputs.revenue.instalment * 1.2)} (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.instalment = inp.revenue.instalment * factor;
      },
    },
    {
      id: 'placementFee',
      name: 'Placement Fee',
      baseValueLabel: `RM${baseInputs.revenue.placementFee}`,
      lowValueLabel: `RM${Math.round(baseInputs.revenue.placementFee * 0.8)} (-20%)`,
      highValueLabel: `RM${Math.round(baseInputs.revenue.placementFee * 1.2)} (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.placementFee = inp.revenue.placementFee * factor;
      },
    },
    {
      id: 'placedShare',
      name: 'Graduate Placement Rate',
      baseValueLabel: `${(baseInputs.revenue.placedShare * 100).toFixed(0)}%`,
      lowValueLabel: `${(baseInputs.revenue.placedShare * 0.8 * 100).toFixed(0)}% (-20%)`,
      highValueLabel: `${Math.min(100, (baseInputs.revenue.placedShare * 1.2 * 100)).toFixed(0)}% (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.placedShare = Math.min(1.0, inp.revenue.placedShare * factor);
      },
    },
    {
      id: 'baseFeeRate',
      name: 'Base Collection Fee Rate',
      baseValueLabel: `${(baseInputs.revenue.baseFeeRate * 100).toFixed(1)}%`,
      lowValueLabel: `${(baseInputs.revenue.baseFeeRate * 0.8 * 100).toFixed(1)}% (-20%)`,
      highValueLabel: `${(baseInputs.revenue.baseFeeRate * 1.2 * 100).toFixed(1)}% (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.baseFeeRate = inp.revenue.baseFeeRate * factor;
      },
    },
    {
      id: 'upliftFeeRate',
      name: 'PTPK Uplift Fee Rate',
      baseValueLabel: `${(baseInputs.revenue.upliftFeeRate * 100).toFixed(0)}%`,
      lowValueLabel: `${(baseInputs.revenue.upliftFeeRate * 0.8 * 100).toFixed(0)}% (-20%)`,
      highValueLabel: `${(baseInputs.revenue.upliftFeeRate * 1.2 * 100).toFixed(0)}% (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.upliftFeeRate = inp.revenue.upliftFeeRate * factor;
      },
    },
    {
      id: 'reactivatedTargets',
      name: 'Reactivated Borrowers (Y5)',
      baseValueLabel: `${baseInputs.revenue.reactivatedTargets[4].toLocaleString()} borrowers`,
      lowValueLabel: `${Math.round(baseInputs.revenue.reactivatedTargets[4] * 0.8).toLocaleString()} (-20%)`,
      highValueLabel: `${Math.round(baseInputs.revenue.reactivatedTargets[4] * 1.2).toLocaleString()} (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.reactivatedTargets = inp.revenue.reactivatedTargets.map((t) =>
          Math.max(0, Math.round(t * factor))
        ) as [number, number, number, number, number];
      },
    },
    {
      id: 'reactivationFeeRate',
      name: 'Reactivation Fee Rate',
      baseValueLabel: `${(baseInputs.revenue.reactivationFeeRate * 100).toFixed(0)}%`,
      lowValueLabel: `${(baseInputs.revenue.reactivationFeeRate * 0.8 * 100).toFixed(0)}% (-20%)`,
      highValueLabel: `${(baseInputs.revenue.reactivationFeeRate * 1.2 * 100).toFixed(0)}% (+20%)`,
      apply: (inp, factor) => {
        inp.revenue.reactivationFeeRate = inp.revenue.reactivationFeeRate * factor;
      },
    },
    {
      id: 'staffSalaries',
      name: 'Team Salaries & Market Cost',
      baseValueLabel: 'Base payroll',
      lowValueLabel: '-20% costs',
      highValueLabel: '+20% costs',
      apply: (inp, factor) => {
        inp.costs.roles.forEach((r) => {
          r.salary = r.salary * factor;
          r.market = r.market * factor;
        });
      },
    },
    {
      id: 'platformRate',
      name: 'Platform Repayment Rates',
      baseValueLabel: 'Yr 1: 80% ... Yr 5: 52%',
      lowValueLabel: '-20% across all cohorts',
      highValueLabel: '+20% across all cohorts',
      apply: (inp, factor) => {
        inp.revenue.platformRate = inp.revenue.platformRate.map((rate) =>
          Math.min(1.0, rate * factor)
        ) as [number, number, number, number, number, number];
      },
    },
  ];

  const results: SensitivityItem[] = drivers.map((driver) => {
    // Low (-20%)
    const lowInputs = cloneInputs(baseInputs);
    driver.apply(lowInputs, 0.8);
    const lowRes = simulate(lowInputs);
    const lowProfit = lowRes.kpis.total5YearProfit;

    // High (+20%)
    const highInputs = cloneInputs(baseInputs);
    driver.apply(highInputs, 1.2);
    const highRes = simulate(highInputs);
    const highProfit = highRes.kpis.total5YearProfit;

    const lowDelta = lowProfit - baseProfit;
    const highDelta = highProfit - baseProfit;
    const swing = Math.abs(highProfit - lowProfit);

    return {
      id: driver.id,
      name: driver.name,
      baseValueLabel: driver.baseValueLabel,
      lowValueLabel: driver.lowValueLabel,
      highValueLabel: driver.highValueLabel,
      lowProfit,
      highProfit,
      lowDelta,
      highDelta,
      swing,
    };
  });

  // Sort descending by total swing
  return results.sort((a, b) => b.swing - a.swing);
}
