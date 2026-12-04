import React from 'react';

export interface TooltipItem {
  color: string;
  label: string;
  value: string;
  secondary?: string;
}

interface ChartTooltipProps {
  title: string;
  subtitle?: string;
  items: TooltipItem[];
  x: number;
  y: number;
  containerWidth: number;
}

export const ChartTooltip: React.FC<ChartTooltipProps> = ({
  title,
  subtitle,
  items,
  x,
  y,
  containerWidth,
}) => {
  const isRightSide = x > containerWidth * 0.65;
  const tooltipX = isRightSide ? x - 235 : x + 18;
  const tooltipY = Math.max(10, y - 45);

  return (
    <div
      className="pointer-events-none absolute z-30 min-w-[210px] rounded-2xl border border-subtle bg-surface/95 p-3.5 shadow-lg backdrop-blur-md transition-transform duration-75"
      style={{
        left: `${tooltipX}px`,
        top: `${tooltipY}px`,
      }}
    >
      <div className="border-b border-subtle pb-1.5">
        <div className="text-xs font-semibold text-ink tracking-tight">{title}</div>
        {subtitle && <div className="text-[11px] text-ink-muted">{subtitle}</div>}
      </div>
      <div className="mt-2 space-y-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full shrink-0 border border-white/40"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-ink-muted font-sans">{item.label}</span>
            </div>
            <span className="font-mono-numbers font-medium text-ink">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
