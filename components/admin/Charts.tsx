export function CategoryBars({ data }: { data: { cat: string; live: number; scheduled: number }[] }) {
  const max = Math.max(...data.map((d) => d.live + d.scheduled), 1);
  return (
    <div className="space-y-4 p-5">
      {data.map((d) => {
        const total = d.live + d.scheduled;
        return (
          <div key={d.cat}>
            <div className="mb-1.5 flex items-baseline justify-between text-sm">
              <span className="font-medium text-slate-800 dark:text-slate-200">{d.cat}</span>
              <span className="text-slate-500 dark:text-slate-400">
                <b className="text-slate-900 dark:text-white">{d.live}</b> live · {total} total
              </span>
            </div>
            <div className="flex h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10" role="img" aria-label={`${d.cat}: ${d.live} live of ${total}`}>
              <div className="bg-brand-600" style={{ width: `${(d.live / max) * 100}%` }} />
              <div className="bg-brand-600/25" style={{ width: `${(d.scheduled / max) * 100}%` }} />
            </div>
          </div>
        );
      })}
      <div className="flex gap-5 pt-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-brand-600" />Published</span>
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-brand-600/25" />Outline only</span>
      </div>
    </div>
  );
}

const COLORS = ["#0d7a54", "#f2b01e", "#12283f"];

export function LevelDonut({ data }: { data: { level: string; count: number }[] }) {
  const total = data.reduce((a, d) => a + d.count, 0) || 1;
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-col items-center gap-5 p-5 sm:flex-row sm:justify-center">
      <svg viewBox="0 0 140 140" width="168" height="168" role="img" aria-label="Courses by level">
        <g transform="rotate(-90 70 70)">
          {data.map((d, i) => {
            const len = (d.count / total) * c;
            const el = (
              <circle key={d.level} cx="70" cy="70" r={r} fill="none" stroke={COLORS[i]} strokeWidth="18" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} />
            );
            offset += len;
            return el;
          })}
        </g>
        <text x="70" y="68" textAnchor="middle" className="fill-slate-900 dark:fill-white" style={{ fontSize: 24, fontWeight: 700 }}>{total}</text>
        <text x="70" y="86" textAnchor="middle" className="fill-slate-500" style={{ fontSize: 10 }}>courses</text>
      </svg>
      <ul className="w-full space-y-3 sm:w-auto">
        {data.map((d, i) => (
          <li key={d.level} className="flex items-center gap-3 text-sm">
            <i className="h-3 w-3 rounded-sm" style={{ background: COLORS[i] }} />
            <span className="w-28 text-slate-600 dark:text-slate-300">{d.level}</span>
            <b className="text-slate-900 dark:text-white">{d.count}</b>
            <span className="text-slate-400">{Math.round((d.count / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
