import React from 'react';
import { InfoTooltip } from './InfoTooltip';

interface MonthGridInputProps {
  label: string;
  values: [number, number, number, number, number, number];
  defaultValues: [number, number, number, number, number, number];
  unit?: string;
  isPercent?: boolean;
  step?: number;
  min?: number;
  max?: number;
  tooltip?: string;
  warning?: string;
  onChange: (newVals: [number, number, number, number, number, number]) => void;
}

export const MonthGridInput: React.FC<MonthGridInputProps> = ({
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
    const next = [...values] as [number, number, number, number, number, number];
    next[index] = finalVal;
    onChange(next);
  };

  return (
    <div className="py-2.5 border-b border-subtle/50 last:border-0">
      <div className="flex items-center justify-between text-xs mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-ink">{label}</span>
          {tooltip && <InfoTooltip text={tooltip} />}
          {isChanged && (
            <span
              title="Modified from Base default"
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            />
          )}
        </div>
        {unit && <span className="text-[11px] text-ink-muted">{unit}</span>}
      </div>

      <div className="grid grid-cols-6 gap-1">
        {values.map((val, idx) => {
          const displayVal = isPercent ? +(val * 100).toFixed(0) : val;
          const isCellChanged = Math.abs(val - defaultValues[idx]) > 0.0001;

          return (
            <div key={idx} className="flex flex-col">
              <span
                className="text-[10px] text-ink-muted text-center mb-0.5"
                title={`Month ${idx + 1}`}
              >
                M{idx + 1}
              </span>
              <input
                type="number"
                min={min}
                max={max}
                step={step}
                value={displayVal}
                onChange={(e) => handleCellChange(idx, e.target.value)}
                className={`w-full rounded-lg border px-1 py-1 text-center font-mono-numbers text-xs focus:border-accent focus:bg-surface focus:outline-hidden transition-colors ${
                  isCellChanged
                    ? 'border-accent/60 bg-accent/10 text-accent font-semibold'
                    : 'border-subtle bg-bg text-ink'
                }`}
              />
            </div>
          );
        })}
      </div>

      {warning && (
        <div className="mt-1.5 text-[11px] text-warning bg-warning/10 border border-warning/20 px-2.5 py-1 rounded-lg">
          {warning}
        </div>
      )}
    </div>
  );
};
