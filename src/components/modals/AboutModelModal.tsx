import React from 'react';
import { X, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';

interface AboutModelModalProps {
  onClose: () => void;
}

export const AboutModelModal: React.FC<AboutModelModalProps> = ({ onClose }) => {
  const simplifications = [
    {
      title: 'Fixed Cohort Grid',
      desc: 'Each centre brings 17 cohort slots starting 42 months before joining, spaced by 6 months (intakes locked at 2/year in v1, programme 18m, grace 6m).',
    },
    {
      title: 'Cohort Alignment',
      desc: "Centres' student intakes align with their joining month (intakes at months 1, 7, 13, etc. after joining).",
    },
    {
      title: 'Zero Centre Closures',
      desc: 'Centres are assumed to remain active. Lowering year targets below previous year creates negative new centres treated as departures.',
    },
    {
      title: 'Referral Commission Approximation',
      desc: 'Commission is modeled as referredShare × referralRate × centre fees, simplifying 24-month cap and tier mechanics.',
    },
    {
      title: 'Borrowers Maintained on Roster',
      desc: 'Loans run up to 120 months (longer than the 60-month simulator horizon); declining repayment is captured by stepped downward repayment rate schedules.',
    },
    {
      title: 'Placement Timing',
      desc: 'Graduates placed from the month a centre joins using all students completed (not solely PTPK-funded).',
    },
    {
      title: 'Pre-Tax Operating Profit',
      desc: 'Operating profit is presented before corporate income tax, financing costs, and balance sheet depreciation.',
    },
    {
      title: 'Tech Staffing Schedule',
      desc: 'Months 7–12 have no dedicated tech staff unless marketPayPhaseIn[Y1] > 0.',
    },
  ];

  const assumptionSources = [
    {
      param: 'Stepped Baseline 42% / 37% / 32%',
      source:
        "PTPK chairman reported ~42% of borrowers had historically made repayments (2024). Platform uplift fee is calculated strictly above this stepped baseline.",
    },
    {
      param: 'Students Per Intake (50)',
      source:
        'PTPK official data: ~22,000 loans approved Jan–Aug 2025 across ~306 active centres (~105–110 new PTPK students per centre/year).',
    },
    {
      param: 'Centre Scale (70 by Y5)',
      source: 'Represents ~22% market penetration of the ~306 TVET centres with active PTPK financing in Malaysia.',
    },
    {
      param: 'Instalment (RM150/month)',
      source:
        'Average PTPK skills loan ~RM15,500 repaid over up to 120 months at 3% administrative charge via payroll deduction.',
    },
    {
      param: 'Grace Period (6 months)',
      source: 'PTPK skills-training school leavers commence loan repayment 6 months after programme completion.',
    },
    {
      param: 'Placement Fee (RM500/hire)',
      source: 'To be validated with 5 employer partners in technical shortage sectors during the 12-month pilot.',
    },
    {
      param: 'Reactivation Target (4,000 by Y5)',
      source: "Represents ~2% of PTPK's estimated ~200,000 existing non-paying borrowers reactivated via payroll deduction.",
    },
    {
      param: 'PTPK Payment Delay (2 months)',
      source: 'Standard government voucher and treasury processing timing assumption for collection and reactivation fees.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md">
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col rounded-3xl bg-white shadow-[0_25px_60px_rgba(0,0,0,0.2)] dark:bg-[#1c1c1e] border border-black/[0.08] dark:border-white/[0.1] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4 dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#0071e3]" />
            <h2 className="text-base font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
              About This Projection Model
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#86868b] hover:bg-black/[0.05] hover:text-[#1d1d1f] dark:hover:bg-white/[0.08] dark:hover:text-white transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-[#1d1d1f] dark:text-[#f5f5f7]">
          {/* Source of Truth Card */}
          <div className="rounded-2xl border border-[#34c759]/20 bg-[#34c759]/10 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#34c759] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] text-sm">
                  100% Spreadsheet Exact Reproduction (Revision 75)
                </h4>
                <p className="mt-1 text-[#86868b] dark:text-slate-300 text-xs leading-relaxed">
                  This simulation engine matches the master "PTPK Collection Business – 5-Year Revenue Projection"
                  spreadsheet formula-by-formula. Default inputs reproduce all revenue, cost, cash, and KPI figures to
                  within ±0.01 RM across all 60 months.
                </p>
              </div>
            </div>
          </div>

          {/* Section 10: Known Simplifications */}
          <div>
            <h3 className="font-semibold text-sm text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight mb-2.5">
              Model Architecture & Simplifications (PRD §10)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {simplifications.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/[0.06] bg-[#f5f5f7]/60 p-3.5 dark:border-white/[0.08] dark:bg-[#161617]/60"
                >
                  <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] block mb-1">
                    {idx + 1}. {item.title}
                  </span>
                  <span className="text-[#86868b] leading-relaxed text-[11px]">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 11: Data Sources */}
          <div>
            <h3 className="font-semibold text-sm text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight mb-2.5">
              Key Assumptions & Baseline Sources (PRD §11)
            </h3>
            <div className="divide-y divide-black/[0.04] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] dark:divide-white/[0.04] overflow-hidden">
              {assumptionSources.map((item, idx) => (
                <div key={idx} className="p-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 bg-white dark:bg-[#1c1c1e]">
                  <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7] sm:w-1/3 shrink-0">
                    {item.param}
                  </span>
                  <span className="text-[#86868b] sm:w-2/3 text-[11px]">
                    {item.source}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Formal Disclaimer */}
          <div className="rounded-2xl border border-black/[0.06] bg-[#f5f5f7]/80 p-4 text-[#86868b] dark:border-white/[0.08] dark:bg-[#161617]/80">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#ff9500] shrink-0 mt-0.5" />
              <p className="italic text-[11px] leading-relaxed">
                "Illustrative projection for discussion. Not a forecast or financial advice. Key assumptions (PTPK
                partnership, repayment uplift, employer placement fees) are unvalidated and are the subject of the
                12-month pilot."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
