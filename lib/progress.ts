"use client";

import { useSyncExternalStore } from "react";

const KEY = "ftc-progress-v1";

export type Entry = { done?: boolean; best?: number };
export type Progress = Record<string, Entry>;

const EMPTY: Progress = {};
let cacheRaw: string | null = null;
let cacheVal: Progress = EMPTY;
const listeners = new Set<() => void>();

function read(): Progress {
  let raw = "";
  try {
    raw = localStorage.getItem(KEY) || "";
  } catch {}
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    try {
      cacheVal = raw ? (JSON.parse(raw) as Progress) : EMPTY;
    } catch {
      cacheVal = EMPTY;
    }
  }
  return cacheVal;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function updateEntry(cid: number, idx: number, fn: (e: Entry) => Entry) {
  const all = { ...read() };
  const k = `${cid}:${idx}`;
  all[k] = fn({ ...(all[k] || {}) });
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
  listeners.forEach((l) => l());
}

export const keyOf = (cid: number, idx: number) => `${cid}:${idx}`;

export function doneCount(p: Progress, cid: number, total: number) {
  let n = 0;
  for (let i = 0; i < total; i++) if (p[keyOf(cid, i)]?.done) n++;
  return n;
}

// 50% or more on a lesson's practice quiz counts as a pass.
export function quizPass(p: Progress, cid: number, idx: number, qCount: number) {
  const e = p[keyOf(cid, idx)];
  return !!(e && typeof e.best === "number" && e.best / qCount >= 0.5);
}

/** Index of the recommended lesson; -1 = none, -2 = finished the reading but quiz not passed on the last-open lesson. */
export function recommendedIdx(p: Progress, cid: number, total: number, qCounts: number[]) {
  for (let i = 0; i < total; i++) {
    if (quizPass(p, cid, i, qCounts[i] || 3)) continue;
    if (p[keyOf(cid, i)]?.done) return i === total - 1 ? -1 : -2;
    return i;
  }
  return -1;
}
