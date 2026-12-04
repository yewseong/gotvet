import { AnnualSummary, MonthlyRow } from '../engine/types';

export function exportAnnualCsv(years: AnnualSummary[]) {
  const headers = [
    'Year',
    'Active Centres (YE)',
    'Students Enrolled',
    'Borrowers in Repayment (YE)',
    'Loan Repayments Collected (RM)',
    'Base Fee (RM)',
    'Uplift Fee (RM)',
    'Centre Fees (RM)',
    'Placement Fees (RM)',
    'Reactivation Fees (RM)',
    'Total Revenue (RM)',
    'Staff Costs (RM)',
    'Commissions (RM)',
    'Marketing (RM)',
    'Tech Ops & Build (RM)',
    'Office Travel Legal (RM)',
    'Total Costs (RM)',
    'Operating Profit (RM)',
    'Year-End Cash (RM)',
    'Headcount',
  ];

  const rows = years.map((y) => [
    y.year,
    y.centres,
    y.students,
    y.borrowers,
    y.collections.toFixed(2),
    y.baseFee.toFixed(2),
    y.upliftFee.toFixed(2),
    y.centreFees.toFixed(2),
    y.placementFees.toFixed(2),
    y.reactivationFees.toFixed(2),
    y.revenue.toFixed(2),
    y.staff.toFixed(2),
    y.commissions.toFixed(2),
    y.marketing.toFixed(2),
    y.techOpsBuild.toFixed(2),
    y.officeTravelLegal.toFixed(2),
    y.costs.toFixed(2),
    y.profit.toFixed(2),
    y.yearEndCash.toFixed(2),
    y.headcount,
  ]);

  // Total 5-year row
  const totalRow = [
    '5-Year Total',
    '—',
    years.reduce((a, y) => a + y.students, 0),
    '—',
    years.reduce((a, y) => a + y.collections, 0).toFixed(2),
    years.reduce((a, y) => a + y.baseFee, 0).toFixed(2),
    years.reduce((a, y) => a + y.upliftFee, 0).toFixed(2),
    years.reduce((a, y) => a + y.centreFees, 0).toFixed(2),
    years.reduce((a, y) => a + y.placementFees, 0).toFixed(2),
    years.reduce((a, y) => a + y.reactivationFees, 0).toFixed(2),
    years.reduce((a, y) => a + y.revenue, 0).toFixed(2),
    years.reduce((a, y) => a + y.staff, 0).toFixed(2),
    years.reduce((a, y) => a + y.commissions, 0).toFixed(2),
    years.reduce((a, y) => a + y.marketing, 0).toFixed(2),
    years.reduce((a, y) => a + y.techOpsBuild, 0).toFixed(2),
    years.reduce((a, y) => a + y.officeTravelLegal, 0).toFixed(2),
    years.reduce((a, y) => a + y.costs, 0).toFixed(2),
    years.reduce((a, y) => a + y.profit, 0).toFixed(2),
    '—',
    '—',
  ];

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(',')), totalRow.join(',')].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'ptpk-simulation-annual-pl.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
