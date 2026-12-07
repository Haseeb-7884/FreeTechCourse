"use client";

import { doneCount, useProgress } from "@/lib/progress";

export default function DoneChip({ cid, total }: { cid: number; total: number }) {
  const p = useProgress();
  const n = doneCount(p, cid, total);
  if (!n) return null;
  return (
    <span className="font-bold text-brand-d">
      ✓ {n} of {total} lessons done
    </span>
  );
}
