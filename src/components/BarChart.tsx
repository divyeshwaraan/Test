import { useEffect, useRef, useState } from 'react';

export interface BarDatum {
  label: string;
  value: number;
  secondary?: number;
}

export function BarChart({
  data,
  height = 220,
  format,
  formatSecondary,
  secondaryLabel,
}: {
  data: BarDatum[];
  height?: number;
  format?: (v: number) => string;
  formatSecondary?: (v: number) => string;
  secondaryLabel?: string;
}) {
  const fmt = format ?? ((v: number) => v.toFixed(2));
  const max = Math.max(...data.map((d) => Math.max(d.value, d.secondary ?? 0)), 0.0001);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setMounted(true)),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full">
      {secondaryLabel && (
        <div className="flex items-center gap-4 mb-3 text-xs font-medium text-forest-700">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-forest-500" /> This month
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-lime-300" /> {secondaryLabel}
          </span>
        </div>
      )}
      <div className="flex items-end justify-between gap-3 sm:gap-4" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1 h-full justify-end min-w-0">
            <div className="relative w-full flex items-end justify-center gap-1 h-full">
              <div
                className="w-full max-w-[30px] rounded-t-lg bg-forest-500 origin-bottom transition-transform duration-700 ease-out"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  transform: mounted ? 'scaleY(1)' : 'scaleY(0)',
                  transitionDelay: `${i * 70}ms`,
                }}
              />
              {d.secondary !== undefined && (
                <div
                  className="w-full max-w-[30px] rounded-t-lg bg-lime-300 origin-bottom transition-transform duration-700 ease-out"
                  style={{
                    height: `${(d.secondary / max) * 100}%`,
                    transform: mounted ? 'scaleY(1)' : 'scaleY(0)',
                    transitionDelay: `${i * 70 + 90}ms`,
                  }}
                />
              )}
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-forest-700 tabular-nums whitespace-nowrap">
                {d.secondary !== undefined && formatSecondary ? formatSecondary(d.secondary) : fmt(d.value)}
              </span>
            </div>
            <span className="text-[11px] font-medium text-forest-600 truncate w-full text-center">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
