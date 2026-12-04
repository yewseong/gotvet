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
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={displayValue}
            onChange={handleInputChange}
            className="w-16 rounded-lg border border-black/[0.1] bg-[#f5f5f7] px-2 py-0.5 text-right font-mono-numbers text-xs text-[#1d1d1f] focus:border-[#0071e3] focus:bg-white focus:outline-hidden dark:border-white/[0.14] dark:bg-[#2c2c2e] dark:text-white dark:focus:bg-[#1c1c1e] transition-colors"
          />
          {unit && <span className="text-[11px] text-[#86868b]">{unit}</span>}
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
          className="h-1 w-full cursor-pointer appearance-none rounded-full bg-black/[0.08] dark:bg-white/[0.12] accent-[#0071e3]"
        />
      </div>
    </div>
  );
};
