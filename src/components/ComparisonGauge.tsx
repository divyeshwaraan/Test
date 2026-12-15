export function ComparisonGauge({
  value,
  min = 0,
  max = 10,
  markers,
}: {
  value: number;
  min?: number;
  max?: number;
  markers: Array<{ value: number; label: string }>;
}) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <div className="w-full">
      <div className="relative h-4 rounded-full bg-gradient-to-r from-lime-300 via-forest-300 to-amber-400 overflow-visible">
        <div
          className="absolute -top-1.5 h-7 w-7 rounded-full bg-white border-4 border-forest-600 shadow-soft transition-[left] duration-700 ease-out"
          style={{ left: `calc(${pct}% - 14px)` }}
        />
      </div>
      <div className="relative mt-2 h-8 text-xs">
        {markers.map((m) => {
          const mp = Math.min(100, Math.max(0, ((m.value - min) / (max - min)) * 100));
          return (
            <div
              key={m.label}
              className="absolute flex flex-col items-center -translate-x-1/2"
              style={{ left: `${mp}%` }}
            >
              <span className="h-2 w-px bg-forest-300" />
              <span className="mt-1 font-semibold text-forest-800 whitespace-nowrap">{m.label}</span>
              <span className="text-forest-500 whitespace-nowrap">
                {m.value.toFixed(1)} t
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
