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
    <div className="min-h-screen bg-bg text-ink flex flex-col font-sans selection:bg-accent selection:text-white">
      {/* Top Bar */}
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
      <div className="w-full border-b border-subtle bg-surface/80 px-4 sm:px-8 py-2.5 backdrop-blur-md no-print">
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-[1720px] mx-auto">
          {/* Status badge */}
          <div className="flex items-center gap-3 text-xs">
            {activeScenario === 'Base' &&
            Math.abs(simulationResult.kpis.fundingNeeded - 321043.10) <= 0.01 &&
            simulationResult.kpis.monthOfLowestCash === 18 &&
            simulationResult.kpis.firstProfitMonth === 7 ? (
              <div className="flex items-center gap-1.5 text-accent font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="text-ink">Model check: matches spreadsheet (Revision 76)</span>
              </div>
            ) : (
              <div className="text-ink-muted">
                {activeScenario === 'Conservative'
                  ? 'Conservative scenario'
                  : activeScenario === 'Optimistic'
                  ? 'Optimistic scenario'
                  : 'Custom scenario: differs from the spreadsheet base case'}
              </div>
            )}
            <span className="text-subtle hidden sm:inline">|</span>
            <span className="text-ink-muted hidden sm:inline">
              5-year model · All figures in Ringgit (RM)
            </span>
          </div>

          {/* Segmented Controls */}
          <div className="flex items-center gap-1 rounded-full bg-subtle/60 p-1 text-xs font-sans">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'overview'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-ink hover:bg-surface/60'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('tables')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'tables'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-ink hover:bg-surface/60'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>P&L Tables</span>
            </button>
            <button
              onClick={() => setActiveTab('sensitivity')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'sensitivity'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-ink hover:bg-surface/60'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Sensitivity</span>
            </button>
            <button
              onClick={() => setActiveTab('assumptions')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 font-medium transition-all duration-150 ${
                activeTab === 'assumptions'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-ink hover:bg-surface/60'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Assumptions</span>
            </button>

            {/* Presenter quick driver adjustment */}
            {isPresenterMode && (
              <button
                onClick={() => setShowPresenterDrawer(!showPresenterDrawer)}
                className="flex items-center gap-1.5 rounded-full bg-accent hover:bg-accent-hover text-white px-3 py-1 font-medium shadow-xs transition-all ml-1 active:scale-95"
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
          <aside className="w-[360px] xl:w-[390px] shrink-0 h-[calc(100vh-93px)] overflow-hidden border-r border-subtle no-print">
            <InputPanel
              inputs={inputs}
              onChange={setInputs}
              onReset={handleReset}
              buildTotal={simulationResult.kpis.platformBuildTotal}
            />
          </aside>
        )}

        {/* Presenter Slide-Over Drawer */}
        {isPresenterMode && showPresenterDrawer && (
          <div className="fixed inset-y-0 right-0 z-50 w-[380px] shadow-2xl flex flex-col bg-surface border-l border-subtle">
            <div className="flex items-center justify-between p-4 border-b border-subtle">
              <span className="font-semibold text-sm text-ink">
                Presenter Controls
              </span>
              <button
                onClick={() => setShowPresenterDrawer(false)}
                className="rounded-full p-1.5 text-ink-muted hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <InputPanel
                inputs={inputs}
                onChange={setInputs}
                onReset={handleReset}
                buildTotal={simulationResult.kpis.platformBuildTotal}
              />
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

          {/* Footer Disclaimer */}
          <footer className="mt-12 border-t border-subtle pt-6 pb-12 text-center text-xs text-ink-muted">
            <p className="max-w-3xl mx-auto italic leading-relaxed">
              "Illustrative projection for discussion. Not a forecast or financial advice. Key assumptions
              (PTPK partnership, repayment uplift, employer placement fees) are unvalidated and are the subject
              of the 12-month pilot."
            </p>
            <div className="mt-3 text-[11px] text-ink-muted">
              GoTVET Projection Simulator · PTPK Skills Financing Collection Business · Model Version 1.0 (Rev 76)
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
