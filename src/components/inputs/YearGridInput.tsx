import React from 'react';
import { InfoTooltip } from './InfoTooltip';

interface YearGridInputProps {
  label: string;
  values: [number, number, number, number, number];
  defaultValues: [number, number, number, number, number];
  unit?: string;
  isPercent?: boolean;
  step?: number;
  min?: number;
  max?: number;
  tooltip?: string;
  warning?: string;
  onChange: (newVals: [number, number, number, number, number]) => void;
}

export const YearGridInput: React.FC<YearGridInputProps> = ({
  label,
  values,
  defaultValues,
  unit,
  isPercent = false,
  step = 1,
  min = 0,
  max = 999999,
  tooltip,
  warning,
  onChange,
}) => {
  const isChanged = values.some((v, i) => Math.abs(v - defaultValues[i]) > 0.0001);

  const handleCellChange = (index: number, rawVal: string) => {
    const parsed = parseFloat(rawVal);
    if (isNaN(parsed)) return;
    const finalVal = isPercent ? parsed / 100 : parsed;
    const next = [...values] as [number, number, number, number, number];
    next[index] = finalVal;
    onChange(next);
  };

  return (
    <div className="py-2.5 border-b border-black/[0.04] last:border-0 dark:border-white/[0.04]">
      <div className="flex items-center justify-between text-xs mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">{label}</span>
          {tooltip && <InfoTooltip text={tooltip} />}
          {isChanged && (
            <span
              title="Modified from Base default"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#ff9500]"
            />
          )}
        </div>
        {unit && <span className="text-[11px] text-[#86868b]">{unit}</span>}
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {values.map((val, idx) => {
          const displayVal = isPercent ? +(val * 100).toFixed(0) : val;
          const isCellChanged = Math.abs(val - defaultValues[idx]) > 0.0001;

          return (
            <div key={idx} className="flex flex-col">
              <span className="text-[10px] text-[#86868b] text-center mb-0.5">Y{idx + 1}</span>
              <input
                type="number"
                min={min}
                max={max}
                step={step}
                value={displayVal}
                onChange={(e) => handleCellChange(idx, e.target.value)}
                className={`w-full rounded-lg border px-1.5 py-1 text-center font-mono-numbers text-xs focus:border-[#0071e3] focus:bg-white focus:outline-hidden dark:bg-[#2c2c2e] dark:text-white dark:focus:bg-[#1c1c1e] transition-colors ${
                  isCellChanged
                    ? 'border-[#ff9500]/60 bg-[#ff9500]/10 text-[#ff9500] font-semibold'
                    : 'border-black/[0.1] bg-[#f5f5f7] text-[#1d1d1f] dark:border-white/[0.14]'
                }`}
              />
            </div>
          );
        })}
      </div>

      {warning && (
        <div className="mt-1.5 text-[11px] text-[#ff9500] bg-[#ff9500]/10 px-2.5 py-1 rounded-lg">
          {warning}
        </div>
      )}
    </div>
  );
};
