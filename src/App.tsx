/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Sliders,
  BarChart3,
  Table as TableIcon,
  Activity,
  FileText,
  X,
} from 'lucide-react';
import { DEFAULTS, cloneInputs, simulate } from './engine/engine';
import { detectActiveScenario, getPreset, ScenarioPresetName } from './engine/presets';
import { computeSensitivity } from './engine/sensitivity';
import { SimulationInputs } from './engine/types';
import { decodeStateFromUrl, encodeStateToUrl } from './utils/urlState';
import { exportAnnualCsv } from './utils/exportCsv';

// Components
import { TopBar } from './components/TopBar';
import { KPIRow } from './components/KPIRow';
import { InputPanel } from './components/inputs/InputPanel';
import { RevenueByStreamChart } from './components/charts/RevenueByStreamChart';
import { RevenueVsCostsChart } from './components/charts/RevenueVsCostsChart';
import { CumulativeCashChart } from './components/charts/CumulativeCashChart';
import { CostBreakdownChart } from './components/charts/CostBreakdownChart';
import { GrowthDriversChart } from './components/charts/GrowthDriversChart';
import { PerCentreEconomicsChart } from './components/charts/PerCentreEconomicsChart';
import { SensitivityTornadoChart } from './components/charts/SensitivityTornadoChart';
import { AnnualRevenueTable } from './components/tables/AnnualRevenueTable';
import { AnnualCostsTable } from './components/tables/AnnualCostsTable';
import { MonthlyDetailTable } from './components/tables/MonthlyDetailTable';
import { AssumptionsSummaryTable } from './components/tables/AssumptionsSummaryTable';
import { CompareModal } from './components/modals/CompareModal';
import { AboutModelModal } from './components/modals/AboutModelModal';

export default function App() {
  const [inputs, setInputs] = useState<SimulationInputs>(() => {
    const urlInputs = decodeStateFromUrl();
    return urlInputs || cloneInputs(DEFAULTS);
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPresenterMode, setIsPresenterMode] = useState(false);
  const [showPresenterDrawer, setShowPresenterDrawer] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'tables' | 'sensitivity' | 'assumptions'>('overview');

  const activeScenario = useMemo<ScenarioPresetName>(() => {
    return detectActiveScenario(inputs);
  }, [inputs]);

  const simulationResult = useMemo(() => {
    return simulate(inputs);
  }, [inputs]);

  const sensitivityItems = useMemo(() => {
    return computeSensitivity(inputs);
  }, [inputs]);

  const handleSelectPreset = (presetName: 'Base' | 'Conservative' | 'Optimistic') => {
    const newInputs = getPreset(presetName);
    setInputs(newInputs);
    window.history.replaceState(null, '', window.location.pathname);
  };

  const handleReset = () => {
    handleSelectPreset('Base');
  };

  const handleShareLink = () => {
    const shareableUrl = encodeStateToUrl(inputs);
    navigator.clipboard.writeText(shareableUrl).then(() => {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    });
  };

  const handleExportAnnual = () => {
    exportAnnualCsv(simulationResult.years);
  };

  const handleExportMonthly = () => {
    const link = document.createElement('a');
    const headers = [
      'Month', 'Year', 'Centres', 'NewCentres', 'Students', 'Borrowers', 'Collections',
      'BaseFee', 'UpliftFee', 'CentreFees', 'Graduates', 'PlacementFees',
      'ReactivatedBorrowers', 'ReactivationFees', 'TotalRevenue', 'Staff', 'Commissions',
      'Marketing', 'TechOps', 'OfficeTravelLegal', 'Build', 'TotalCosts',
      'OperatingProfit', 'CashIn', 'NetCash', 'CumulativeCash'
    ];
    const csvContent = [
      headers.join(','),
      ...simulationResult.rows.map(r => [
        r.M, r.year, r.C, r.J, r.D, r.E, r.F.toFixed(2), r.G.toFixed(2), r.H.toFixed(2),
        r.K.toFixed(2), r.V, r.W.toFixed(2), r.X, r.Y.toFixed(2), r.I.toFixed(2),
        r.L.toFixed(2), r.Mc.toFixed(2), r.N.toFixed(2), r.O.toFixed(2), r.P.toFixed(2),
        r.Z.toFixed(2), r.Q.toFixed(2), r.R.toFixed(2), r.S.toFixed(2), r.T.toFixed(2), r.U.toFixed(2)
      ].join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    link.href = URL.createObjectURL(blob);
    link.download = 'ptpk-simulation-monthly-60-months.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] flex flex-col font-sans selection:bg-[#0071e3] selection:text-white dark:bg-[#000000] dark:text-[#f5f5f7]">
      {/* Apple-Style Navigation Bar */}
      <TopBar
        activeScenario={activeScenario}
        onSelectScenario={handleSelectPreset}
        onReset={handleReset}
        onOpenCompare={() => setShowCompareModal(true)}
        onOpenAbout={() => setShowAboutModal(true)}
        onExportAnnualCsv={handleExportAnnual}
        onExportMonthlyCsv={handleExportMonthly}
        isPresenterMode={isPresenterMode}
        onTogglePresenter={() => setIsPresenterMode(!isPresenterMode)}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onShareLink={handleShareLink}
        shareCopied={shareCopied}
      />

      {/* Subheader Status & Segmented Tab Navigation */}
      <div className="w-full border-b border-black/[0.06] bg-white/70 px-4 sm:px-8 py-2.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#161617]/70 no-print">
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-[1720px] mx-auto">
          {/* Status badge */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-[#34c759] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Verified against Revision 75</span>
            </div>
            <span className="text-black/[0.1] dark:text-white/[0.15] hidden sm:inline">|</span>
            <span className="text-[#86868b] hidden sm:inline">
              5-year model · All values in Ringgit (RM)
            </span>
          </div>

          {/* Apple Segmented Controls */}
          <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.1] p-1 text-xs font-sans">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'overview'
                  ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-[#323236] dark:text-white'
                  : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('tables')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'tables'
                  ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-[#323236] dark:text-white'
                  : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>P&L Tables</span>
            </button>
            <button
              onClick={() => setActiveTab('sensitivity')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'sensitivity'
                  ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-[#323236] dark:text-white'
                  : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Sensitivity</span>
            </button>
            <button
              onClick={() => setActiveTab('assumptions')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'assumptions'
                  ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-[#323236] dark:text-white'
                  : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Assumptions</span>
            </button>

            {/* Presenter quick driver adjustment */}
            {isPresenterMode && (
              <button
                onClick={() => setShowPresenterDrawer(!showPresenterDrawer)}
                className="flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white px-3 py-1 font-medium shadow-xs transition-all ml-1 active:scale-95"
              >
                <Sliders className="w-3 h-3" />
                <span>Adjust Drivers</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Viewport */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Input Sidebar */}
        {!isPresenterMode && isSidebarOpen && (
          <aside className="w-[360px] xl:w-[390px] shrink-0 h-[calc(100vh-93px)] overflow-hidden border-r border-black/[0.06] dark:border-white/[0.08] no-print">
            <InputPanel inputs={inputs} onChange={setInputs} onReset={handleReset} />
          </aside>
        )}

        {/* Presenter Slide-Over Drawer */}
        {isPresenterMode && showPresenterDrawer && (
          <div className="fixed inset-y-0 right-0 z-50 w-[380px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex flex-col bg-white dark:bg-[#1c1c1e] border-l border-black/[0.08] dark:border-white/[0.1]">
            <div className="flex items-center justify-between p-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <span className="font-semibold text-sm text-[#1d1d1f] dark:text-[#f5f5f7]">
                Presenter Controls
              </span>
              <button
                onClick={() => setShowPresenterDrawer(false)}
                className="rounded-full p-1.5 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <InputPanel inputs={inputs} onChange={setInputs} onReset={handleReset} />
            </div>
          </div>
        )}

        {/* Main Dashboard Canvas */}
        <main className="flex-1 h-[calc(100vh-93px)] overflow-y-auto px-4 sm:px-8 py-5 space-y-6 max-w-[1720px] mx-auto w-full">
          {/* Key Metrics Strip */}
          <section className="w-full">
            <KPIRow
              kpis={simulationResult.kpis}
              isPresenter={isPresenterMode}
              isSidebarOpen={!isPresenterMode && isSidebarOpen}
            />
          </section>

          {/* Tab 1: Overview & Interactive Charts */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RevenueByStreamChart years={simulationResult.years} />
                <RevenueVsCostsChart rows={simulationResult.rows} />
              </div>

              <div className="w-full">
                <CumulativeCashChart rows={simulationResult.rows} kpis={simulationResult.kpis} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <CostBreakdownChart years={simulationResult.years} />
                <GrowthDriversChart years={simulationResult.years} />
              </div>

              <div className="w-full">
                <PerCentreEconomicsChart
                  pc={simulationResult.pc}
                  revenueInputs={inputs.revenue}
                />
              </div>
            </div>
          )}

          {/* Tab 2: P&L Tables */}
          {activeTab === 'tables' && (
            <div className="space-y-5">
              <AnnualRevenueTable years={simulationResult.years} />
              <AnnualCostsTable years={simulationResult.years} />
              <MonthlyDetailTable rows={simulationResult.rows} />
            </div>
          )}

          {/* Tab 3: Sensitivity Tornado */}
          {activeTab === 'sensitivity' && (
            <div className="space-y-4">
              <SensitivityTornadoChart
                items={sensitivityItems}
                baseProfit={simulationResult.kpis.total5YearProfit}
              />
            </div>
          )}

          {/* Tab 4: Assumptions Summary Audit */}
          {activeTab === 'assumptions' && (
            <div className="space-y-4">
              <AssumptionsSummaryTable inputs={inputs} />
            </div>
          )}

          {/* Minimalist Apple Footer */}
          <footer className="mt-12 border-t border-black/[0.06] dark:border-white/[0.08] pt-6 pb-12 text-center text-xs text-[#86868b]">
            <p className="max-w-3xl mx-auto italic leading-relaxed">
              "Illustrative projection for discussion. Not a forecast or financial advice. Key assumptions
              (PTPK partnership, repayment uplift, employer placement fees) are unvalidated and are the subject
              of the 12-month pilot."
            </p>
            <div className="mt-3 text-[11px] text-[#86868b]">
              [PLATFORM NAME] Projection Simulator · PTPK Skills Financing Collection Business · Model Version 1.0 (Rev 75)
            </div>
          </footer>
        </main>
      </div>

      {/* Modals */}
      {showCompareModal && (
        <CompareModal currentInputs={inputs} onClose={() => setShowCompareModal(false)} />
      )}

      {showAboutModal && <AboutModelModal onClose={() => setShowAboutModal(false)} />}
    </div>
  );
}
