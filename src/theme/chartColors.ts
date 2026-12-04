/**
 * Centralized theme tokens and chart series color definitions
 * Palette: https://colorhunt.co/palette/f9f7f7dbe2ef3f72af112d4e
 */

export const PALETTE = {
  bg: '#F9F7F7',
  surface: '#FFFFFF',
  subtle: '#DBE2EF',
  accent: '#3F72AF',
  accentHover: '#2A5285',
  ink: '#112D4E',
  inkMuted: '#5B6B82',
  negative: '#B42318',
  warning: '#B7791F',
  chart1: '#112D4E',
  chart2: '#2A5285',
  chart3: '#3F72AF',
  chart4: '#7FA3D1',
  chart5: '#C3D2EA',
} as const;

export const REVENUE_STREAM_COLORS = {
  baseFee: PALETTE.chart1, // #112D4E
  upliftFee: PALETTE.chart2, // #2A5285
  centreFees: PALETTE.chart3, // #3F72AF
  placementFees: PALETTE.chart4, // #7FA3D1
  reactivationFees: PALETTE.chart5, // #C3D2EA
} as const;

export const REVENUE_STREAMS_META = [
  { key: 'baseFee', label: 'Base Collection Fee (5%)', color: REVENUE_STREAM_COLORS.baseFee, textOnBar: '#FFFFFF' },
  { key: 'upliftFee', label: 'Uplift Fee (15%)', color: REVENUE_STREAM_COLORS.upliftFee, textOnBar: '#FFFFFF' },
  { key: 'centreFees', label: 'Centre Fees', color: REVENUE_STREAM_COLORS.centreFees, textOnBar: '#FFFFFF' },
  { key: 'placementFees', label: 'Employer Placement Fees', color: REVENUE_STREAM_COLORS.placementFees, textOnBar: PALETTE.ink },
  { key: 'reactivationFees', label: 'Reactivation Fees', color: REVENUE_STREAM_COLORS.reactivationFees, textOnBar: PALETTE.ink },
] as const;

export const COST_CATEGORY_COLORS = {
  staff: PALETTE.chart1, // #112D4E
  commissions: PALETTE.chart2, // #2A5285
  marketing: PALETTE.chart3, // #3F72AF
  techOpsBuild: PALETTE.chart4, // #7FA3D1
  officeTravelLegal: PALETTE.chart5, // #C3D2EA
} as const;

export const COST_CATEGORIES_META = [
  { key: 'staff', label: 'Staff & Statutory', color: COST_CATEGORY_COLORS.staff, textOnBar: '#FFFFFF' },
  { key: 'commissions', label: 'Referral & Sales Commissions', color: COST_CATEGORY_COLORS.commissions, textOnBar: '#FFFFFF' },
  { key: 'marketing', label: 'Marketing & Student Ads', color: COST_CATEGORY_COLORS.marketing, textOnBar: '#FFFFFF' },
  { key: 'techOpsBuild', label: 'Tech, Ops & Build', color: COST_CATEGORY_COLORS.techOpsBuild, textOnBar: PALETTE.ink },
  { key: 'officeTravelLegal', label: 'Office, Travel & Legal', color: COST_CATEGORY_COLORS.officeTravelLegal, textOnBar: PALETTE.ink },
] as const;
