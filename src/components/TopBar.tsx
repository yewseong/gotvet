import React, { useState } from 'react';
import {
  Download,
  Share2,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  HelpCircle,
  RotateCcw,
  Layers,
  Check,
} from 'lucide-react';
import { ScenarioPresetName } from '../engine/presets';

interface TopBarProps {
  activeScenario: ScenarioPresetName;
  onSelectScenario: (scenario: 'Base' | 'Conservative' | 'Optimistic') => void;
  onReset: () => void;
  onOpenCompare: () => void;
  onOpenAbout: () => void;
  onExportAnnualCsv: () => void;
  onExportMonthlyCsv: () => void;
  isPresenterMode: boolean;
  onTogglePresenter: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onShareLink: () => void;
  shareCopied: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeScenario,
  onSelectScenario,
  onReset,
  onOpenCompare,
  onOpenAbout,
  onExportAnnualCsv,
  onExportMonthlyCsv,
  isPresenterMode,
  onTogglePresenter,
  isSidebarOpen,
  onToggleSidebar,
  onShareLink,
  shareCopied,
}) => {
  const [isExportOpen, setIsExportOpen] = useState(false);

  const handlePrint = () => {
    setIsExportOpen(false);
    window.print();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface border-b border-subtle transition-all no-print shadow-2xs">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3 max-w-[1720px] mx-auto">
        {/* Left: Brand Wordmark & Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {!isPresenterMode && (
            <button
              onClick={onToggleSidebar}
              className="rounded-full p-2 text-ink-muted hover:text-ink hover:bg-subtle/50 transition-all active:scale-95"
              title={isSidebarOpen ? 'Hide drivers panel' : 'Show drivers panel'}
              aria-label="Toggle input panel"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          )}

          <div className="flex flex-col">
            <span className="font-display text-[15px] font-bold tracking-tight text-ink whitespace-nowrap">
              [PLATFORM NAME]
            </span>
            <span className="text-[11px] text-ink-muted tracking-normal whitespace-nowrap hidden sm:inline">
              5-Year Financial Projection Simulator · TVET & PTPK Repayment
            </span>
          </div>
        </div>

        {/* Center: Scenario Selector */}
        <div className="flex items-center gap-1 rounded-full bg-subtle/60 p-1 shrink-0">
          {(['Base', 'Conservative', 'Optimistic'] as const).map((sc) => (
            <button
              key={sc}
              onClick={() => onSelectScenario(sc)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium whitespace-nowrap transition-all duration-200 active:scale-95 ${
                activeScenario === sc
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-ink hover:bg-surface/60'
              }`}
            >
              {sc}
            </button>
          ))}
          {activeScenario === 'Custom' && (
            <span className="rounded-full bg-surface text-ink px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-xs border border-subtle">
              Custom
            </span>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Reset button */}
          <button
            onClick={onReset}
            className="hidden md:flex items-center gap-1.5 rounded-full border border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-subtle/50 transition-all active:scale-95"
            title="Reset to Base defaults"
          >
            <RotateCcw className="w-3.5 h-3.5 text-ink-muted" />
            <span>Reset</span>
          </button>

          {/* Compare button */}
          <button
            onClick={onOpenCompare}
            className="flex items-center gap-1.5 rounded-full border border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-subtle/50 transition-all active:scale-95"
            title="Compare scenarios side-by-side"
          >
            <Layers className="w-3.5 h-3.5 text-ink-muted" />
            <span className="hidden sm:inline">Compare</span>
          </button>

          {/* Presenter Mode Toggle */}
          <button
            onClick={onTogglePresenter}
            className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all active:scale-95 ${
              isPresenterMode
                ? 'border-accent bg-accent/10 text-accent font-semibold'
                : 'border-subtle bg-surface text-ink hover:bg-subtle/50'
            }`}
            title={isPresenterMode ? 'Exit presenter mode' : 'Enter presenter mode for pitch meetings'}
          >
            {isPresenterMode ? (
              <Minimize2 className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 text-ink-muted" />
            )}
            <span className="hidden sm:inline">Presenter</span>
          </button>

          {/* Share Link button */}
          <button
            onClick={onShareLink}
            className="flex items-center gap-1.5 rounded-full border border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-subtle/50 transition-all active:scale-95"
            title="Copy shareable link with current inputs"
          >
            {shareCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-accent" />
                <span className="text-accent font-medium hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-ink-muted" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsExportOpen(!isExportOpen)}
              className="flex items-center gap-1.5 rounded-full bg-accent hover:bg-accent-hover px-4 py-1.5 text-xs font-medium text-white shadow-xs active:scale-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            {isExportOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-subtle bg-surface p-1.5 shadow-lg z-50 text-xs"
                onMouseLeave={() => setIsExportOpen(false)}
              >
                <button
                  onClick={() => {
                    setIsExportOpen(false);
                    onExportAnnualCsv();
                  }}
                  className="flex w-full items-center px-3.5 py-2 rounded-xl text-ink hover:bg-subtle/50 text-left transition-colors"
                >
                  Export Annual P&L (CSV)
                </button>
                <button
                  onClick={() => {
                    setIsExportOpen(false);
                    onExportMonthlyCsv();
                  }}
                  className="flex w-full items-center px-3.5 py-2 rounded-xl text-ink hover:bg-subtle/50 text-left transition-colors"
                >
                  Export 60-Month Detail (CSV)
                </button>
                <div className="border-t border-subtle my-1" />
                <button
                  onClick={handlePrint}
                  className="flex w-full items-center px-3.5 py-2 rounded-xl text-ink hover:bg-subtle/50 text-left transition-colors"
                >
                  Print / Save PDF Report
                </button>
              </div>
            )}
          </div>

          {/* About Model button */}
          <button
            onClick={onOpenAbout}
            className="rounded-full p-2 text-ink-muted hover:text-ink hover:bg-subtle/50 transition-all active:scale-95"
            title="About model formulas & data sources"
            aria-label="About model"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
