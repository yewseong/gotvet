import React from 'react';
import { InfoTooltip } from './InfoTooltip';

interface SliderWithInputProps {
  label: string;
  value: number;
  defaultValue: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  isPercent?: boolean;
  tooltip?: string;
  onChange: (val: number) => void;
}

export const SliderWithInput: React.FC<SliderWithInputProps> = ({
  label,
  value,
  defaultValue,
  min,
  max,
  step = 1,
  unit = '',
  isPercent = false,
  tooltip,
  onChange,
}) => {
  const displayValue = isPercent ? +(value * 100).toFixed(1) : value;
  const isChanged = Math.abs(value - defaultValue) > 0.0001;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    if (isNaN(raw)) return;
    const finalVal = isPercent ? raw / 100 : raw;
    onChange(finalVal);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    const finalVal = isPercent ? raw / 100 : raw;
    onChange(finalVal);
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
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={displayValue}
            onChange={handleInputChange}
            className="w-16 rounded-lg border border-subtle bg-bg px-2 py-0.5 text-right font-mono-numbers text-xs text-ink focus:border-accent focus:bg-surface focus:outline-hidden transition-colors"
          />
          {unit && <span className="text-[11px] text-ink-muted">{unit}</span>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={displayValue}
          onChange={handleSliderChange}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-subtle accent-accent"
        />
      </div>
    </div>
  );
};
