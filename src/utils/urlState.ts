import { DEFAULTS, cloneInputs } from '../engine/engine';
import { SimulationInputs } from '../engine/types';

export function encodeStateToUrl(inputs: SimulationInputs): string {
  try {
    const json = JSON.stringify(inputs);
    const b64 = btoa(encodeURIComponent(json));
    const url = new URL(window.location.href);
    url.searchParams.set('state', b64);
    return url.toString();
  } catch (err) {
    console.error('Failed to encode state to URL:', err);
    return window.location.href;
  }
}

export function decodeStateFromUrl(): SimulationInputs | null {
  try {
    const url = new URL(window.location.href);
    const b64 = url.searchParams.get('state');
    if (!b64) return null;
    const json = decodeURIComponent(atob(b64));
    const parsed = JSON.parse(json);
    // Basic verification: must have revenue, costs, build
    if (parsed && parsed.revenue && parsed.costs && parsed.build) {
      const mergedBuild = {
        ...DEFAULTS.build,
        ...parsed.build,
      };
      if (!Array.isArray(mergedBuild.modules)) {
        mergedBuild.modules = cloneInputs(DEFAULTS).build.modules;
      }
      if (!Array.isArray(mergedBuild.cloudHosting)) {
        mergedBuild.cloudHosting = [...DEFAULTS.build.cloudHosting];
      }
      if (typeof mergedBuild.projectCap !== 'number') {
        mergedBuild.projectCap = DEFAULTS.build.projectCap;
      }
      delete (mergedBuild as any).contingency;
      delete (mergedBuild as any).legal;

      return {
        revenue: { ...DEFAULTS.revenue, ...parsed.revenue },
        costs: { ...DEFAULTS.costs, ...parsed.costs },
        build: mergedBuild,
      } as SimulationInputs;
    }
  } catch (err) {
    console.warn('Failed to parse state from URL:', err);
  }
  return null;
}

export function formatCurrency(value: number, decimals = 0): string {
  const rounded = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const parts = rounded.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sign = value < 0 ? '-' : '';
  const absParts0 = parts[0].replace('-', '');
  return `${sign}RM${absParts0}${parts[1] ? '.' + parts[1] : ''}`;
}

export function formatCompactCurrency(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}RM${(abs / 1_000_000).toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}RM${Math.round(abs / 1_000)}k`;
  }
  return `${sign}RM${Math.round(abs)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString();
}
