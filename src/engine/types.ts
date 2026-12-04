export interface RoleConfig {
  name: string;
  salary: number; // paid now (RM/month)
  market: number; // market cost if paid (RM/month)
  heads: [number, number, number, number, number]; // Headcount Y1-Y5
  field?: boolean;
}

export interface RevenueInputs {
  instalment: number;
  baseFeeRate: number;
  upliftFeeRate: number;
  studentsPerIntake: number;
  intakesPerYear: number;
  programmeMonths: number;
  graceMonths: number;
  completionRate: number;
  ptpkShare: number;
  centresMonth1: number;
  centreTargets: [number, number, number, number, number];
  pastCohorts: number;
  alumniFactor: number;
  centrePricing: 1 | 2; // 1 = flat monthly, 2 = per new student
  flatCentreFee: number;
  perStudentFee: number;
  placementFee: number;
  placedShare: number;
  reactivationFeeRate: number;
  reactivatedTargets: [number, number, number, number, number];
  baseline: [number, number, number, number, number, number];
  platformRate: [number, number, number, number, number, number];
}

export interface CostInputs {
  statutoryRate: number;
  roles: RoleConfig[];
  marketPayPhaseIn: [number, number, number, number, number];
  cloudPerMonth: [number, number, number, number, number];
  officePerMonth: [number, number, number, number, number];
  centreMarketingPerYear: [number, number, number, number, number];
  legalPerYear: [number, number, number, number, number];
  referredShare: [number, number, number, number, number];
  referralRate: [number, number, number, number, number];
  salesCommissionPerCentre: [number, number, number, number, number];
  adsPerIntakePerCentre: [number, number, number, number, number];
  messagingPerBorrower: [number, number, number, number, number];
  travelPerFieldStaff: [number, number, number, number, number];
  paymentFeeRate: [number, number, number, number, number];
  ptpkPaymentDelayMonths: number;
}

export interface BuildModule {
  name: string;
  budget: number;
}

export interface BuildInputs {
  techLeadSalary: number;            // used for the pilot team, months 4–6
  developerSalary: number;
  techLeadShareAfterLaunch: number;
  projectCap: number;                // total project cost cap, RM
  modules: BuildModule[];            // budgets spread evenly over months 1–3
  securityReview: number[];          // 6 values, months 1–6
  cloudHosting: number[];            // 6 values; subtracted again because it is already in operating costs
  aiCodingTools: number[];
  aiModelUsage: number[];
  uiKit: number[];
  paymentGatewaySetup: number[];
}

export interface SimulationInputs {
  revenue: RevenueInputs;
  costs: CostInputs;
  build: BuildInputs;
}

export interface MonthlyRow {
  M: number; // Month 1..60
  year: number; // 1..5
  C: number; // Active centres
  J: number; // New centres
  D: number; // Students enrolled
  E: number; // Borrowers in repayment
  F: number; // Collections through platform
  G: number; // Base fee
  H: number; // Uplift fee
  I: number; // Total revenue
  K: number; // Centre fees
  L: number; // Staff costs
  Mc: number; // Commissions
  N: number; // Marketing costs
  O: number; // Tech & operations
  P: number; // Office, travel, legal
  Q: number; // Total costs
  R: number; // Operating profit
  S: number; // Cash received
  T: number; // Net cash flow
  U: number; // Cumulative cash
  V: number; // Graduates
  W: number; // Placement fees
  X: number; // Reactivated borrowers paying
  Y: number; // Reactivation fees
  Z: number; // Platform build cost
}

export interface AnnualSummary {
  year: number;
  centres: number; // Year-end
  students: number;
  borrowers: number; // Year-end
  collections: number;
  baseFee: number;
  upliftFee: number;
  centreFees: number;
  placementFees: number;
  reactivationFees: number;
  revenue: number;
  staff: number;
  commissions: number;
  marketing: number;
  techOpsBuild: number;
  officeTravelLegal: number;
  costs: number;
  profit: number;
  yearEndCash: number;
  headcount: number;
}

export interface PerCentreCurves {
  students: number[];
  borrowers: number[];
  collections: number[];
  uplift: number[];
  graduates: number[];
}

export interface SimulationKPIs {
  fundingNeeded: number;
  monthOfLowestCash: number;
  firstProfitMonth: number | null;
  sustainedBreakEvenMonth: number | null;
  total5YearRevenue: number;
  total5YearProfit: number;
  total5YearCosts: number;
  year5Revenue: number;
  year5Profit: number;
  year5OperatingMargin: number;
  activeCentresY5: number;
  borrowersInRepaymentY5: number;
  platformBuildTotal: number;
}

export interface SimulationResult {
  rows: MonthlyRow[];
  years: AnnualSummary[];
  pc: PerCentreCurves;
  kpis: SimulationKPIs;
  buildMonthly: number[];
  buildSubtotal: number;
  buildContingency: number;
  buildProjectTotal: number;
}
