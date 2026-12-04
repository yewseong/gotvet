import {
  AnnualSummary,
  BuildInputs,
  CostInputs,
  MonthlyRow,
  PerCentreCurves,
  RevenueInputs,
  RoleConfig,
  SimulationInputs,
  SimulationKPIs,
  SimulationResult,
} from './types';

export const DEFAULT_REVENUE: RevenueInputs = {
  instalment: 150,
  baseFeeRate: 0.05,
  upliftFeeRate: 0.15,
  studentsPerIntake: 50,
  intakesPerYear: 2,
  programmeMonths: 18,
  graceMonths: 6,
  completionRate: 0.90,
  ptpkShare: 1.00,
  centresMonth1: 1,
  centreTargets: [3, 15, 30, 50, 70],
  pastCohorts: 4,
  alumniFactor: 0.70,
  centrePricing: 2,
  flatCentreFee: 1000,
  perStudentFee: 110,
  placementFee: 500,
  placedShare: 0.85,
  reactivationFeeRate: 0.20,
  reactivatedTargets: [300, 1000, 2000, 3000, 4000],
  baseline: [0.42, 0.42, 0.37, 0.37, 0.37, 0.32],
  platformRate: [0.80, 0.70, 0.62, 0.56, 0.52, 0.48],
};

export const DEFAULT_ROLES: RoleConfig[] = [
  { name: 'CEO / founder', salary: 0, market: 12000, heads: [1, 1, 1, 1, 1] },
  { name: 'CTO / tech lead', salary: 0, market: 15000, heads: [1, 1, 1, 1, 1] },
  { name: 'Partnerships and PTPK relations lead', salary: 0, market: 10000, heads: [1, 1, 1, 1, 1] },
  { name: 'Software engineers', salary: 0, market: 7500, heads: [2, 3, 4, 5, 6] },
  { name: 'Product and design', salary: 0, market: 7000, heads: [0, 1, 1, 1, 2] },
  { name: 'Sales executives (centres)', salary: 3500, market: 0, heads: [0, 1, 1, 2, 2], field: true },
  { name: 'Centre success and onboarding', salary: 3500, market: 0, heads: [1, 1, 1, 2, 2], field: true },
  { name: 'Employer partnerships and placement', salary: 3500, market: 0, heads: [1, 1, 2, 2, 3], field: true },
  { name: 'Collections and borrower support', salary: 3000, market: 0, heads: [1, 1, 2, 4, 6] },
  { name: 'Digital marketing', salary: 3000, market: 0, heads: [0, 1, 1, 2, 2] },
  { name: 'Finance, admin and HR', salary: 3500, market: 0, heads: [1, 1, 1, 2, 2] },
];

export const DEFAULT_COSTS: CostInputs = {
  statutoryRate: 0.15,
  roles: DEFAULT_ROLES,
  marketPayPhaseIn: [0, 0.5, 1, 1, 1],
  cloudPerMonth: [800, 1500, 2200, 2500, 2500],
  officePerMonth: [0, 0, 0, 0, 0],
  centreMarketingPerYear: [30000, 60000, 90000, 120000, 120000],
  legalPerYear: [30000, 30000, 30000, 30000, 30000],
  referredShare: [0, 0.15, 0.25, 0.30, 0.30],
  referralRate: [0.15, 0.15, 0.15, 0.15, 0.15],
  salesCommissionPerCentre: [500, 500, 500, 500, 500],
  adsPerIntakePerCentre: [1000, 1000, 1000, 1000, 1000],
  messagingPerBorrower: [0.5, 0.5, 0.5, 0.5, 0.5],
  travelPerFieldStaff: [500, 500, 500, 500, 500],
  paymentFeeRate: [0.015, 0.015, 0.015, 0.015, 0.015],
  ptpkPaymentDelayMonths: 2,
};

export const DEFAULT_BUILD: BuildInputs = {
  techLeadSalary: 12000,
  developerSalary: 6500,
  techLeadShareAfterLaunch: 0.15,
  projectCap: 138000,
  modules: [
    { name: 'Shared foundations', budget: 6380 },
    { name: 'A · Centre portal and AI-assisted PTPK applications', budget: 19150 },
    { name: 'B · Student app', budget: 8605 },
    { name: 'C · Employer portal', budget: 12025 },
    { name: 'D · PTPK collection engine', budget: 27465 },
    { name: 'E · Agent portal', budget: 4900 },
    { name: 'F · Job board', budget: 2450 },
  ],
  securityReview: [0, 0, 10000, 0, 0, 0],
  cloudHosting: [800, 800, 800, 800, 800, 800],
  aiCodingTools: [810, 810, 810, 405, 405, 405],
  aiModelUsage: [0, 0, 500, 500, 500, 500],
  uiKit: [1000, 0, 0, 0, 0, 0],
  paymentGatewaySetup: [1000, 0, 0, 0, 0, 0],
};

export const DEFAULTS: SimulationInputs = {
  revenue: DEFAULT_REVENUE,
  costs: DEFAULT_COSTS,
  build: DEFAULT_BUILD,
};

export function cloneInputs(inp: SimulationInputs): SimulationInputs {
  return JSON.parse(JSON.stringify(inp));
}

export function simulate(inp: SimulationInputs): SimulationResult {
  const r = inp.revenue;
  const c = inp.costs;
  const b = inp.build;
  const MONTHS = 60;
  const T = 60;
  const step = 12 / r.intakesPerYear;

  // ---- 1. Per-centre curves, t = 1..60 months since the centre joined ----
  const offsets = Array.from({ length: 17 }, (_, k) => -42 + k * step);
  const b0 = r.studentsPerIntake * r.completionRate * r.ptpkShare;
  const minOffset = -(r.programmeMonths + r.graceMonths) - step * (r.pastCohorts - 1);
  const cohorts = offsets.map((d) => {
    const s = d + r.programmeMonths + r.graceMonths + 1;
    return {
      d,
      s,
      inc: d >= minOffset ? 1 : 0,
      factor: s < 1 ? r.alumniFactor : 1,
    };
  });

  const rateIdx = (t: number, s: number) => Math.min(Math.floor((t - s) / 12) + 1, 6) - 1;
  const pc: PerCentreCurves = {
    students: [],
    borrowers: [],
    collections: [],
    uplift: [],
    graduates: [],
  };

  for (let t = 1; t <= T; t++) {
    let col = 0;
    let up = 0;
    let bor = 0;
    let grad = 0;

    for (const k of cohorts) {
      if (t >= Math.max(1, k.s)) {
        const y = rateIdx(t, k.s);
        const plat = r.platformRate[y];
        const base = r.baseline[y];
        col += k.inc * b0 * k.factor * plat * r.instalment;
        up += k.inc * b0 * Math.max(k.factor * plat - base, 0) * r.instalment * r.upliftFeeRate;
      }
      if (t >= k.s) {
        bor += k.inc * b0;
      }
      if (k.d + r.programmeMonths + 1 === t) {
        grad += r.studentsPerIntake * r.completionRate;
      }
    }
    pc.students.push((t - 1) % step === 0 ? r.studentsPerIntake : 0);
    pc.borrowers.push(bor);
    pc.collections.push(col);
    pc.uplift.push(up);
    pc.graduates.push(grad);
  }

  // ---- 2. Ramps (the only rounded quantities) ----
  const ramp = (m: number, first: number, targets: number[]) => {
    const y = Math.ceil(m / 12);
    if (y === 1) {
      return Math.round(first + ((targets[0] - first) * m) / 12);
    }
    const prev = targets[y - 2];
    return Math.round(prev + ((targets[y - 1] - prev) * (m - 12 * (y - 1))) / 12);
  };

  // ---- 3. Staff and build schedules ----
  const staffMonthly = [0, 1, 2, 3, 4].map((y) => {
    let paid = 0;
    let market = 0;
    c.roles.forEach((role, i) => {
      paid += role.salary * role.heads[y];
      if (i < 5) market += role.market * role.heads[y];
    });
    return (paid + market * c.marketPayPhaseIn[y]) * (1 + c.statutoryRate);
  });

  const headcount = [0, 1, 2, 3, 4].map((y) => c.roles.reduce((a, ro) => a + ro.heads[y], 0));
  const fieldStaff = [0, 1, 2, 3, 4].map((y) =>
    c.roles.filter((ro) => ro.field).reduce((a, ro) => a + ro.heads[y], 0)
  );

  const moduleTotal = b.modules.reduce((a, m) => a + m.budget, 0);
  const pilot = (b.developerSalary + b.techLeadSalary * b.techLeadShareAfterLaunch) * (1 + c.statutoryRate);
  const subtotal = [0, 1, 2, 3, 4, 5].map((i) =>
    (i < 3 ? moduleTotal / 3 : pilot) + b.securityReview[i] + b.cloudHosting[i] + b.aiCodingTools[i]
    + b.aiModelUsage[i] + b.uiKit[i] + b.paymentGatewaySetup[i]);
  const subtotalSum = subtotal.reduce((a, v) => a + v, 0);
  // Contingency = balance up to the cap, never negative
  const capFactor = subtotalSum > 0 ? Math.max(b.projectCap / subtotalSum - 1, 0) : 0;
  const buildMonthly = subtotal.map((v, i) => v * (1 + capFactor) - b.cloudHosting[i]);
  const buildContingency = subtotalSum * capFactor;
  const buildProjectTotal = subtotalSum + buildContingency;

  // ---- 4. Monthly engine ----
  const conv = (newC: number[], curve: number[], M: number) => {
    let s = 0;
    for (let O = 1; O <= M; O++) {
      s += newC[O - 1] * curve[M - O];
    }
    return s;
  };

  const centres: number[] = [];
  const newC: number[] = [];
  for (let m = 1; m <= MONTHS; m++) {
    centres.push(ramp(m, r.centresMonth1, r.centreTargets));
    newC.push(m === 1 ? centres[0] : centres[m - 1] - centres[m - 2]);
  }

  const rows: MonthlyRow[] = [];
  for (let M = 1; M <= MONTHS; M++) {
    const y = Math.ceil(M / 12) - 1;
    const C = centres[M - 1];
    const J = newC[M - 1];
    const D = conv(newC, pc.students, M);
    const E = conv(newC, pc.borrowers, M);
    const F = conv(newC, pc.collections, M);
    const H = conv(newC, pc.uplift, M);
    const V = conv(newC, pc.graduates, M);
    const G = F * r.baseFeeRate;
    const K = r.centrePricing === 1 ? C * r.flatCentreFee : D * r.perStudentFee;
    const W = V * r.placedShare * r.placementFee;
    const X = ramp(M, 0, r.reactivatedTargets);
    const Y = X * r.instalment * r.reactivationFeeRate;
    const I = G + H + K + W + Y;
    const L = staffMonthly[y];
    const Mc = K * c.referredShare[y] * c.referralRate[y] + J * c.salesCommissionPerCentre[y];
    const N = c.centreMarketingPerYear[y] / 12 + (D / r.studentsPerIntake) * c.adsPerIntakePerCentre[y];
    const O = c.cloudPerMonth[y] + (E + X) * c.messagingPerBorrower[y] + K * c.paymentFeeRate[y];
    const P = c.officePerMonth[y] + c.travelPerFieldStaff[y] * fieldStaff[y] + c.legalPerYear[y] / 12;
    const Z = M <= 6 ? buildMonthly[M - 1] : 0;
    const Q = L + Mc + N + O + P + Z;
    const R = I - Q;
    rows.push({
      M,
      year: y + 1,
      C,
      D,
      E,
      F,
      G,
      H,
      I,
      J,
      K,
      L,
      Mc,
      N,
      O,
      P,
      Q,
      R,
      V,
      W,
      X,
      Y,
      Z,
      S: 0,
      T: 0,
      U: 0,
    });
  }

  const d = c.ptpkPaymentDelayMonths;
  let cum = 0;
  rows.forEach((row, i) => {
    const lag = i - d >= 0 ? rows[i - d] : null;
    row.S = row.K + row.W + (lag ? lag.G + lag.H + lag.Y : 0);
    row.T = row.S - row.Q;
    cum += row.T;
    row.U = cum;
  });

  // ---- 5. Annual summary and KPIs ----
  const sum = (y: number, key: keyof MonthlyRow) =>
    rows.filter((rw) => rw.year === y).reduce((a, rw) => a + (rw[key] as number), 0);

  const years: AnnualSummary[] = [1, 2, 3, 4, 5].map((y) => ({
    year: y,
    centres: rows[12 * y - 1].C,
    students: sum(y, 'D'),
    borrowers: rows[12 * y - 1].E,
    collections: sum(y, 'F'),
    baseFee: sum(y, 'G'),
    upliftFee: sum(y, 'H'),
    centreFees: sum(y, 'K'),
    placementFees: sum(y, 'W'),
    reactivationFees: sum(y, 'Y'),
    revenue: sum(y, 'I'),
    staff: sum(y, 'L'),
    commissions: sum(y, 'Mc'),
    marketing: sum(y, 'N'),
    techOpsBuild: sum(y, 'O') + sum(y, 'Z'),
    officeTravelLegal: sum(y, 'P'),
    costs: sum(y, 'Q'),
    profit: sum(y, 'R'),
    yearEndCash: rows[12 * y - 1].U,
    headcount: headcount[y - 1],
  }));

  const minCash = Math.min(...rows.map((rw) => rw.U));
  const monthOfLowestCash = rows.findIndex((rw) => rw.U === minCash) + 1;
  const firstProfitIndex = rows.findIndex((rw) => rw.R > 0);
  const firstProfitMonth = firstProfitIndex >= 0 ? firstProfitIndex + 1 : null;

  // Sustained break-even: first month after which operating profit stays > 0 for all remaining months
  let sustainedBreakEvenMonth: number | null = null;
  for (let m = 1; m <= MONTHS; m++) {
    const allPositiveAfter = rows.slice(m - 1).every((rw) => rw.R > 0);
    if (allPositiveAfter) {
      sustainedBreakEvenMonth = m;
      break;
    }
  }

  const total5YearRevenue = years.reduce((acc, yr) => acc + yr.revenue, 0);
  const total5YearProfit = years.reduce((acc, yr) => acc + yr.profit, 0);
  const total5YearCosts = years.reduce((acc, yr) => acc + yr.costs, 0);
  const year5Revenue = years[4].revenue;
  const year5Profit = years[4].profit;
  const year5OperatingMargin = year5Revenue > 0 ? year5Profit / year5Revenue : 0;
  const platformBuildTotal = buildMonthly.reduce((a, bVal) => a + bVal, 0);

  const kpis: SimulationKPIs = {
    fundingNeeded: -minCash,
    monthOfLowestCash,
    firstProfitMonth,
    sustainedBreakEvenMonth,
    total5YearRevenue,
    total5YearProfit,
    total5YearCosts,
    year5Revenue,
    year5Profit,
    year5OperatingMargin,
    activeCentresY5: rows[59].C,
    borrowersInRepaymentY5: rows[59].E,
    platformBuildTotal,
  };

  return {
    rows,
    years,
    pc,
    kpis,
    buildMonthly,
    buildSubtotal: subtotalSum,
    buildContingency,
    buildProjectTotal,
  };
}
