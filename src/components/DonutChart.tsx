interface DonutDatum {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({
  data,
  size = 190,
  thickness = 26,
  centerLabel,
  centerValue,
}: {
  data: DonutDatum[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6f2ea" strokeWidth={thickness} />
        {total > 0 &&
          data.map((d, i) => {
            const frac = d.value / total;
            const dash = frac * c;
            const el = (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={thickness}
                strokeDasharray={`${Math.max(0, dash - 1.5)} ${c - dash + 1.5}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            );
            offset += dash;
            return el;
          })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-bold text-forest-900">{centerValue}</span>
        <span className="text-xs font-medium text-forest-600">{centerLabel}</span>
      </div>
    </div>
  );
}

export function ChartLegend({ data, unit = 't' }: { data: DonutDatum[]; unit?: string }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <ul className="space-y-2.5 w-full">
      {data.map((d, i) => (
        <li key={i} className="flex items-center gap-2.5 text-sm">
          <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
          <span className="text-forest-800 font-medium flex-1 truncate">{d.label}</span>
          <span className="text-forest-600 tabular-nums">
            {total > 0 ? Math.round((d.value / total) * 100) : 0}% · {d.value.toFixed(2)} {unit}
          </span>
        </li>
      ))}
    </ul>
  );
}
