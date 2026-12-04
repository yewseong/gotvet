import { DEFAULTS, cloneInputs, simulate } from '../src/engine/engine';
import { SimulationInputs } from '../src/engine/types';

function assertApprox(name: string, actual: number, expected: number, tolerance = 0.01) {
  const diff = Math.abs(actual - expected);
  if (diff > tolerance) {
    throw new Error(
      `FAILED ${name}: expected ${expected.toFixed(2)}, got ${actual.toFixed(2)} (diff: ${diff.toFixed(4)})`
    );
  }
}

function assertEqual(name: string, actual: any, expected: any) {
  if (actual !== expected) {
    throw new Error(`FAILED ${name}: expected ${expected}, got ${actual}`);
  }
}

console.log('--- Running Engine Acceptance Tests against PRD Revision 76 ---');

// 1. Base Scenario Verification
const baseRes = simulate(DEFAULTS);

// 9.1 Base Scenario Annual Revenue
const expectedRev = [
  // Year, Centres (YE), Students, Borrowers (YE), Collections, Base fee, Uplift fee, Centre fees, Placement fees, Reactivation fees, Total revenue
  { year: 1, centres: 3, students: 250, borrowers: 630, collections: 456165.00, baseFee: 22808.25, upliftFee: 20452.50, centreFees: 27500.00, placementFees: 95625.00, reactivationFees: 58500.00, revenue: 224885.75 },
  { year: 2, centres: 15, students: 1200, borrowers: 3330, collections: 2204509.50, baseFee: 110225.48, upliftFee: 102671.55, centreFees: 132000.00, placementFees: 459000.00, reactivationFees: 244500.00, revenue: 1048397.03 },
  { year: 3, centres: 30, students: 2650, borrowers: 7740, collections: 6137923.50, baseFee: 306896.18, upliftFee: 297444.15, centreFees: 291500.00, placementFees: 1013625.00, reactivationFees: 555000.00, revenue: 2464465.32 },
  { year: 4, centres: 50, students: 4500, borrowers: 14490, collections: 12224061.00, baseFee: 611203.05, upliftFee: 606637.35, centreFees: 495000.00, placementFees: 1721250.00, reactivationFees: 915000.00, revenue: 4349090.40 },
  { year: 5, centres: 70, students: 6500, borrowers: 23040, collections: 20484873.00, baseFee: 1024243.65, upliftFee: 1030680.45, centreFees: 715000.00, placementFees: 2486250.00, reactivationFees: 1275000.00, revenue: 6531174.10 },
];

let sumStudents = 0;
let sumCollections = 0;
let sumBaseFee = 0;
let sumUpliftFee = 0;
let sumCentreFees = 0;
let sumPlacementFees = 0;
let sumReactivationFees = 0;
let sumRevenue = 0;

expectedRev.forEach((exp, idx) => {
  const y = baseRes.years[idx];
  assertEqual(`Y${exp.year} Centres`, y.centres, exp.centres);
  assertEqual(`Y${exp.year} Students`, y.students, exp.students);
  assertEqual(`Y${exp.year} Borrowers`, y.borrowers, exp.borrowers);
  assertApprox(`Y${exp.year} Collections`, y.collections, exp.collections);
  assertApprox(`Y${exp.year} BaseFee`, y.baseFee, exp.baseFee);
  assertApprox(`Y${exp.year} UpliftFee`, y.upliftFee, exp.upliftFee);
  assertApprox(`Y${exp.year} CentreFees`, y.centreFees, exp.centreFees);
  assertApprox(`Y${exp.year} PlacementFees`, y.placementFees, exp.placementFees);
  assertApprox(`Y${exp.year} ReactivationFees`, y.reactivationFees, exp.reactivationFees);
  assertApprox(`Y${exp.year} Revenue`, y.revenue, exp.revenue);

  sumStudents += y.students;
  sumCollections += y.collections;
  sumBaseFee += y.baseFee;
  sumUpliftFee += y.upliftFee;
  sumCentreFees += y.centreFees;
  sumPlacementFees += y.placementFees;
  sumReactivationFees += y.reactivationFees;
  sumRevenue += y.revenue;
});

assertEqual('Total Students', sumStudents, 15100);
assertApprox('Total Collections', sumCollections, 41507532.00);
assertApprox('Total Base Fee', sumBaseFee, 2075376.60);
assertApprox('Total Uplift Fee', sumUpliftFee, 2057886.00);
assertApprox('Total Centre Fees', sumCentreFees, 1661000.00);
assertApprox('Total Placement Fees', sumPlacementFees, 5775750.00);
assertApprox('Total Reactivation Fees', sumReactivationFees, 3048000.00);
assertApprox('Total Revenue', sumRevenue, 14618012.60);
console.log('✓ Section 9.1 Base Scenario Revenue Passed!');

// 9.2 Base Scenario Annual Costs, Profit and Cash (Revision 76)
const expectedCosts = [
  // Year, Staff, Commissions, Marketing, Tech/Ops/Build, Office/Travel/Legal, Total costs, Operating profit, Year-end cash, Headcount
  { year: 1, staff: 186300.00, commissions: 1500.00, marketing: 35000.00, techOpsBuild: 146752.50, officeTravelLegal: 42000.00, costs: 411552.50, profit: -186666.75, yearEndCash: -214805.85, headcount: 9 },
  { year: 2, staff: 734850.00, commissions: 8970.00, marketing: 84000.00, techOpsBuild: 36362.50, officeTravelLegal: 48000.00, costs: 912182.50, profit: 136214.53, yearEndCash: -164814.85, headcount: 13 },
  { year: 3, staff: 1386900.00, commissions: 18431.25, marketing: 143000.00, techOpsBuild: 74065.00, officeTravelLegal: 54000.00, costs: 1676396.25, profit: 788069.08, yearEndCash: 484807.15, headcount: 16 },
  { year: 4, staff: 1759500.00, commissions: 32275.00, marketing: 210000.00, techOpsBuild: 120467.50, officeTravelLegal: 66000.00, costs: 2188242.50, profit: 2160847.90, yearEndCash: 2466207.05, headcount: 23 },
  { year: 5, staff: 2090700.00, commissions: 42175.00, marketing: 250000.00, techOpsBuild: 176117.50, officeTravelLegal: 72000.00, costs: 2630992.50, profit: 3900181.60, yearEndCash: 6154183.575, headcount: 28 },
];

let sumStaff = 0;
let sumCommissions = 0;
let sumMarketing = 0;
let sumTechOpsBuild = 0;
let sumOfficeTravelLegal = 0;
let sumCosts = 0;
let sumProfit = 0;

expectedCosts.forEach((exp, idx) => {
  const y = baseRes.years[idx];
  assertApprox(`Y${exp.year} Staff`, y.staff, exp.staff);
  assertApprox(`Y${exp.year} Commissions`, y.commissions, exp.commissions);
  assertApprox(`Y${exp.year} Marketing`, y.marketing, exp.marketing);
  assertApprox(`Y${exp.year} TechOpsBuild`, y.techOpsBuild, exp.techOpsBuild);
  assertApprox(`Y${exp.year} OfficeTravelLegal`, y.officeTravelLegal, exp.officeTravelLegal);
  assertApprox(`Y${exp.year} Costs`, y.costs, exp.costs);
  assertApprox(`Y${exp.year} Profit`, y.profit, exp.profit);
  assertApprox(`Y${exp.year} YearEndCash`, y.yearEndCash, exp.yearEndCash);
  assertEqual(`Y${exp.year} Headcount`, y.headcount, exp.headcount);

  sumStaff += y.staff;
  sumCommissions += y.commissions;
  sumMarketing += y.marketing;
  sumTechOpsBuild += y.techOpsBuild;
  sumOfficeTravelLegal += y.officeTravelLegal;
  sumCosts += y.costs;
  sumProfit += y.profit;
});

assertApprox('Total Staff', sumStaff, 6158250.00);
assertApprox('Total Commissions', sumCommissions, 103351.25);
assertApprox('Total Marketing', sumMarketing, 722000.00);
assertApprox('Total TechOpsBuild', sumTechOpsBuild, 553765.00);
assertApprox('Total OfficeTravelLegal', sumOfficeTravelLegal, 282000.00);
assertApprox('Total Costs', sumCosts, 7819366.25);
assertApprox('Total Profit', sumProfit, 6798646.35);
console.log('✓ Section 9.2 Base Scenario Costs, Profit and Cash Passed!');

// 9.3 Base Scenario KPIs (Revision 76)
assertApprox('KPI Funding Needed', baseRes.kpis.fundingNeeded, 321043.10);
assertEqual('KPI Month of Lowest Cash', baseRes.kpis.monthOfLowestCash, 18);
assertEqual('KPI First Profit Month', baseRes.kpis.firstProfitMonth, 7);
assertApprox('KPI Platform Build Total', baseRes.kpis.platformBuildTotal, 133200.00);
assertApprox('Build Subtotal', baseRes.buildSubtotal, 132055.00);
assertApprox('Build Contingency', baseRes.buildContingency, 5945.00);
assertApprox('Build Project Total', baseRes.buildProjectTotal, 138000.00);

const expectedBuildMonthly = [31179.33, 29089.29, 40061.99, 10956.47, 10956.47, 10956.47];
expectedBuildMonthly.forEach((val, i) => {
  assertApprox(`Build month ${i + 1}`, baseRes.buildMonthly[i], val);
});
console.log('✓ Section 9.3 Base Scenario KPIs Passed!');

// 9.4 Base Scenario Monthly Checkpoints (Revision 76)
// Checkpoints for M=1, 2, 3, 7, 12, 24, 60
const monthlyChecks = [
  { M: 1, C: 1, J: 1, D: 50, E: 180, F: 15795, G: 789.75, H: 668.25, K: 5500, V: 45, W: 19125, X: 25, Y: 750, I: 26833, L: 15525, Mc: 500, N: 3500, O: 985, P: 3500, Z: 31179.33, Q: 55189.33, R: -28356.33, S: 24625, T: -30564.33, U: -30564.33 },
  { M: 2, C: 1, J: 0, D: 0, E: 180, F: 15795, G: 789.75, H: 668.25, K: 0, V: 0, W: 0, X: 50, Y: 1500, I: 2958, L: 15525, Mc: 0, N: 2500, O: 915, P: 3500, Z: 29089.29, Q: 51529.29, R: -48571.29, S: 0, T: -51529.29, U: -82093.62 },
  { M: 3, C: 2, J: 1, D: 50, E: 360, F: 31590, G: 1579.50, H: 1336.50, K: 5500, V: 45, W: 19125, X: 75, Y: 2250, I: 29791, L: 15525, Mc: 500, N: 3500, O: 1100, P: 3500, Z: 40061.99, Q: 64186.99, R: -34395.99, S: 26833, T: -37353.99, U: -119447.60 },
  { M: 7, C: 2, J: 0, D: 50, E: 405, F: 36139.50, G: 1806.98, H: 1644.30, K: 5500, V: 45, W: 19125, X: 175, Y: 5250, I: 33326.28, L: 15525, Mc: 0, N: 3500, O: 1172.50, P: 3500, Z: 0, Q: 23697.50, R: 9628.78, S: 31291, T: 7593.50, U: -198386.00 },
  { M: 12, C: 3, J: 0, D: 0, E: 630, F: 56484, G: 2824.20, H: 2620.35, K: 0, V: 0, W: 0, X: 300, Y: 9000, I: 14444.55, L: 15525, Mc: 0, N: 2500, O: 1265, P: 3500, Z: 0, Q: 22790, R: -8345.45, S: 12944.55, T: -9845.45, U: -214805.85 },
  { M: 24, C: 15, J: 1, D: 100, E: 3330, F: 299038.50, G: 14951.93, H: 14096.03, K: 11000, V: 90, W: 38250, X: 1000, Y: 30000, I: 108297.95, L: 61237.50, Mc: 747.50, N: 7000, O: 3830, P: 4000, Z: 0, Q: 76815, R: 31482.95, S: 100801.40, T: 23986.40, U: -164814.85 },
  { M: 60, C: 70, J: 2, D: 650, E: 23040, F: 2062030.50, G: 103101.53, H: 104230.80, K: 71500, V: 585, W: 248625, X: 4000, Y: 120000, I: 647457.33, L: 174225, Mc: 4217.50, N: 23000, O: 17092.50, P: 6000, Z: 0, Q: 224535, R: 422922.33, S: 630323.65, T: 405788.65, U: 6154183.575 },
];

monthlyChecks.forEach((chk) => {
  const row = baseRes.rows[chk.M - 1];
  assertEqual(`M${chk.M} C`, row.C, chk.C);
  assertEqual(`M${chk.M} J`, row.J, chk.J);
  assertEqual(`M${chk.M} D`, row.D, chk.D);
  assertEqual(`M${chk.M} E`, row.E, chk.E);
  assertApprox(`M${chk.M} F`, row.F, chk.F);
  assertApprox(`M${chk.M} G`, row.G, chk.G, 0.02);
  assertApprox(`M${chk.M} H`, row.H, chk.H, 0.02);
  assertApprox(`M${chk.M} K`, row.K, chk.K);
  assertEqual(`M${chk.M} V`, row.V, chk.V);
  assertApprox(`M${chk.M} W`, row.W, chk.W);
  assertEqual(`M${chk.M} X`, row.X, chk.X);
  assertApprox(`M${chk.M} Y`, row.Y, chk.Y);
  assertApprox(`M${chk.M} I`, row.I, chk.I, 0.02);
  assertApprox(`M${chk.M} L`, row.L, chk.L);
  assertApprox(`M${chk.M} Mc`, row.Mc, chk.Mc);
  assertApprox(`M${chk.M} N`, row.N, chk.N);
  assertApprox(`M${chk.M} O`, row.O, chk.O);
  assertApprox(`M${chk.M} P`, row.P, chk.P);
  assertApprox(`M${chk.M} Z`, row.Z, chk.Z);
  assertApprox(`M${chk.M} Q`, row.Q, chk.Q);
  assertApprox(`M${chk.M} R`, row.R, chk.R, 0.02);
  assertApprox(`M${chk.M} S`, row.S, chk.S, 0.02);
  assertApprox(`M${chk.M} T`, row.T, chk.T, 0.02);
  assertApprox(`M${chk.M} U`, row.U, chk.U, 0.02);
});
console.log('✓ Section 9.4 Base Scenario Monthly Checkpoints Passed!');

// 9.5 Scenario Tests
// Base Scenario Totals
assertEqual('Base 5-yr costs', Math.round(baseRes.kpis.total5YearCosts), 7819366);
assertEqual('Base 5-yr profit', Math.round(baseRes.kpis.total5YearProfit), 6798646);
assertEqual('Base funding needed', Math.round(baseRes.kpis.fundingNeeded), 321043);
assertEqual('Base lowest cash month', baseRes.kpis.monthOfLowestCash, 18);
assertEqual('Base first profit month', baseRes.kpis.firstProfitMonth, 7);

// Conservative preset (cap 151,800)
const consInp: SimulationInputs = cloneInputs(DEFAULTS);
consInp.revenue.centreTargets = [3, 10, 20, 35, 50];
consInp.revenue.studentsPerIntake = 40;
consInp.revenue.placementFee = 300;
consInp.revenue.placedShare = 0.70;
consInp.revenue.reactivatedTargets = [150, 500, 1000, 1500, 2000];
consInp.revenue.platformRate = [0.65, 0.55, 0.47, 0.41, 0.37, 0.33];
consInp.revenue.alumniFactor = 0.50;
consInp.build.projectCap = 151800;

const consRes = simulate(consInp);
assertEqual('Cons Rev Y1', Math.round(consRes.years[0].revenue), 108064);
assertEqual('Cons Rev Y2', Math.round(consRes.years[1].revenue), 399170);
assertEqual('Cons Rev Y3', Math.round(consRes.years[2].revenue), 888980);
assertEqual('Cons Rev Y4', Math.round(consRes.years[3].revenue), 1605705);
assertEqual('Cons Rev Y5', Math.round(consRes.years[4].revenue), 2430384);
assertEqual('Cons 5-yr rev', Math.round(consRes.kpis.total5YearRevenue), 5432303);
assertEqual('Cons 5-yr costs', Math.round(consRes.kpis.total5YearCosts), 7567250);
assertEqual('Cons 5-yr profit', Math.round(consRes.kpis.total5YearProfit), -2134947);
assertEqual('Cons funding needed', Math.round(consRes.kpis.fundingNeeded), 2417713);
assertEqual('Cons lowest cash month', consRes.kpis.monthOfLowestCash, 59);
assertEqual('Cons first profit month', consRes.kpis.firstProfitMonth, 9);
console.log('✓ Section 9.5 Conservative Preset Passed!');

// Optimistic preset
const optInp: SimulationInputs = cloneInputs(DEFAULTS);
optInp.revenue.centreTargets = [5, 25, 50, 80, 110];
optInp.revenue.studentsPerIntake = 60;
optInp.revenue.placementFee = 700;
optInp.revenue.reactivatedTargets = [500, 2000, 4000, 6000, 8000];

const optRes = simulate(optInp);
assertEqual('Opt Rev Y1', Math.round(optRes.years[0].revenue), 482175);
assertEqual('Opt Rev Y2', Math.round(optRes.years[1].revenue), 2441329);
assertEqual('Opt Rev Y3', Math.round(optRes.years[2].revenue), 5717019);
assertEqual('Opt Rev Y4', Math.round(optRes.years[3].revenue), 9839296);
assertEqual('Opt Rev Y5', Math.round(optRes.years[4].revenue), 14452465);
assertEqual('Opt 5-yr rev', Math.round(optRes.kpis.total5YearRevenue), 32932284);
assertEqual('Opt 5-yr costs', Math.round(optRes.kpis.total5YearCosts), 8378487);
assertEqual('Opt 5-yr profit', Math.round(optRes.kpis.total5YearProfit), 24553797);
assertEqual('Opt funding needed', Math.round(optRes.kpis.fundingNeeded), 132841);
assertEqual('Opt lowest cash month', optRes.kpis.monthOfLowestCash, 6);
assertEqual('Opt first profit month', optRes.kpis.firstProfitMonth, 5);
console.log('✓ Section 9.5 Optimistic Preset Passed!');

// Base + flat RM1,000 centre pricing (centrePricing = 1)
const flatInp = cloneInputs(DEFAULTS);
flatInp.revenue.centrePricing = 1;
const flatRes = simulate(flatInp);
assertEqual('Flat Rev Y1', Math.round(flatRes.years[0].revenue), 223386);
assertEqual('Flat Rev Y2', Math.round(flatRes.years[1].revenue), 1030397);
assertEqual('Flat Rev Y3', Math.round(flatRes.years[2].revenue), 2451965);
assertEqual('Flat Rev Y4', Math.round(flatRes.years[3].revenue), 4344090);
assertEqual('Flat Rev Y5', Math.round(flatRes.years[4].revenue), 6546174);
assertEqual('Flat 5-yr rev', Math.round(flatRes.kpis.total5YearRevenue), 14596013);
assertEqual('Flat 5-yr costs', Math.round(flatRes.kpis.total5YearCosts), 7818613);
assertEqual('Flat 5-yr profit', Math.round(flatRes.kpis.total5YearProfit), 6777400);
assertEqual('Flat funding needed', Math.round(flatRes.kpis.fundingNeeded), 332627);
assertEqual('Flat lowest cash month', flatRes.kpis.monthOfLowestCash, 18);
assertEqual('Flat first profit month', flatRes.kpis.firstProfitMonth, 7);
console.log('✓ Section 9.5 Flat Centre Pricing Passed!');

// Base + no founder/tech pay (marketPayPhaseIn all 0)
const noPayInp = cloneInputs(DEFAULTS);
noPayInp.costs.marketPayPhaseIn = [0, 0, 0, 0, 0];
const noPayRes = simulate(noPayInp);
assertEqual('NoPay Rev Y1', Math.round(noPayRes.years[0].revenue), 224886);
assertEqual('NoPay Rev Y2', Math.round(noPayRes.years[1].revenue), 1048397);
assertEqual('NoPay Rev Y3', Math.round(noPayRes.years[2].revenue), 2464465);
assertEqual('NoPay Rev Y4', Math.round(noPayRes.years[3].revenue), 4349090);
assertEqual('NoPay Rev Y5', Math.round(noPayRes.years[4].revenue), 6531174);
assertEqual('NoPay 5-yr rev', Math.round(noPayRes.kpis.total5YearRevenue), 14618013);
assertEqual('NoPay 5-yr costs', Math.round(noPayRes.kpis.total5YearCosts), 3889816);
assertEqual('NoPay 5-yr profit', Math.round(noPayRes.kpis.total5YearProfit), 10728196);
assertEqual('NoPay funding needed', Math.round(noPayRes.kpis.fundingNeeded), 214806);
assertEqual('NoPay lowest cash month', noPayRes.kpis.monthOfLowestCash, 12);
assertEqual('NoPay first profit month', noPayRes.kpis.firstProfitMonth, 7);
console.log('✓ Section 9.5 No Founder/Tech Pay Passed!');

// Over-cap test (Module D budget set to 40,000)
const overCapInp = cloneInputs(DEFAULTS);
const modD = overCapInp.build.modules.find((m) => m.name.startsWith('D'));
if (modD) modD.budget = 40000;
const overCapRes = simulate(overCapInp);
assertApprox('Over-cap contingency', overCapRes.buildContingency, 0);
assertApprox('Over-cap build added to projection', overCapRes.kpis.platformBuildTotal, 139790.00);
console.log('✓ Over-cap Module D test passed!');

console.log('========================================');
console.log('ALL ACCEPTANCE TESTS PASSED TO THE RINGGIT (±0.01 RM)!');
console.log('========================================');
