export function fmtDur(mins: number) {
  if (mins < 60) return `~${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `~${h} hr${m ? ` ${m} min` : ""}`;
}

export const pad = (n: number) => (n < 10 ? "0" + n : String(n));
