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
  // Flip left/right so tooltip doesn't get clipped on edges
  const isRightSide = x > containerWidth * 0.65;
  const tooltipX = isRightSide ? x - 225 : x + 18;
  const tooltipY = Math.max(10, y - 45);

  return (
    <div
      className="pointer-events-none absolute z-30 min-w-[210px] rounded-2xl border border-black/[0.08] bg-white/90 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#1c1c1e]/90 transition-transform duration-75"
      style={{
        left: `${tooltipX}px`,
        top: `${tooltipY}px`,
      }}
    >
      <div className="border-b border-black/[0.06] pb-1.5 dark:border-white/[0.08]">
        <div className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">{title}</div>
        {subtitle && <div className="text-[11px] text-[#86868b]">{subtitle}</div>}
      </div>
      <div className="mt-2 space-y-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[#86868b] dark:text-slate-300 font-sans">{item.label}</span>
            </div>
            <span className="font-mono-numbers font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
