import { DEFAULTS, cloneInputs } from './engine';
import { SimulationInputs } from './types';

export type ScenarioPresetName = 'Base' | 'Conservative' | 'Optimistic' | 'Custom';

export function getPreset(name: 'Base' | 'Conservative' | 'Optimistic'): SimulationInputs {
  const base = cloneInputs(DEFAULTS);
  if (name === 'Base') {
    return base;
  }

  if (name === 'Conservative') {
    base.revenue.centreTargets = [3, 10, 20, 35, 50];
    base.revenue.studentsPerIntake = 40;
    base.revenue.placementFee = 300;
    base.revenue.placedShare = 0.70;
    base.revenue.reactivatedTargets = [150, 500, 1000, 1500, 2000];
    base.revenue.platformRate = [0.65, 0.55, 0.47, 0.41, 0.37, 0.33];
    base.revenue.alumniFactor = 0.50;
    base.build.projectCap = 151800;
    return base;
  }

  if (name === 'Optimistic') {
    base.revenue.centreTargets = [5, 25, 50, 80, 110];
    base.revenue.studentsPerIntake = 60;
    base.revenue.placementFee = 700;
    base.revenue.reactivatedTargets = [500, 2000, 4000, 6000, 8000];
    return base;
  }

  return base;
}

function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!keysB.includes(key) || !deepEqual(a[key], b[key])) return false;
  }
  return true;
}

export function detectActiveScenario(current: SimulationInputs): ScenarioPresetName {
  if (deepEqual(current, getPreset('Base'))) return 'Base';
  if (deepEqual(current, getPreset('Conservative'))) return 'Conservative';
  if (deepEqual(current, getPreset('Optimistic'))) return 'Optimistic';
  return 'Custom';
}

export function isPresetMatch(a: SimulationInputs, b: SimulationInputs): boolean {
  return deepEqual(a, b);
}
