"use client";

import Link from "next/link";
import { useState } from "react";
import { doneCount, keyOf, updateEntry, useProgress } from "@/lib/progress";
import type { QuizQ } from "@/lib/types";
import { btnGhost, btnPrimary, panel, pill, recPill } from "@/lib/ui";

type Props = {
  cid: number;
  idx: number; // zero-based lesson index
  courseTitle: string;
  totalLessons: number;
  nextTitle?: string;
  questions: QuizQ[];
};

const RN = "mt-4 rounded-2xl border border-line border-l-4 border-l-brand bg-surface p-4 text-[.95rem] text-muted shadow-card [&_b]:text-heading";

export default function Practice({ cid, idx, courseTitle, totalLessons, nextTitle, questions }: Props) {
  const p = useProgress();
  const [run, setRun] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const entry = p[keyOf(cid, idx)];
  const dn = doneCount(p, cid, totalLessons);
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const score = questions.reduce((s, q, i) => s + (answers[i] === q[2] ? 1 : 0), 0);
  const finished = total > 0 && answered === total;

  function choose(qi: number, oi: number) {
    if (answers[qi] !== undefined) return;
    const next = { ...answers, [qi]: oi };
    setAnswers(next);
    if (Object.keys(next).length === total) {
      const sc = questions.reduce((s, q, i) => s + (next[i] === q[2] ? 1 : 0), 0);
      updateEntry(cid, idx, (e) => ({ ...e, best: typeof e.best === "number" ? Math.max(e.best, sc) : sc }));
    }
  }

  const best = typeof entry?.best === "number" ? entry.best : null;
  const need = Math.ceil((total || 3) / 2);
  const passed = best !== null && best / (total || 3) >= 0.5;

  return (
    <div className="mt-10 border-t border-line pt-8" key={run}>
      <span className={pill}>Practice</span>
      <h2 className="mt-3 text-2xl font-extrabold text-heading">Check your understanding</h2>
      <p className="mt-2 text-muted">
        Answering from memory — retrieval practice — is what makes a lesson stick. Three quick questions on this lesson, with the reasoning shown after each answer.
      </p>
      <div className={`${panel} mt-4`}>
        <b className="text-heading">Course progress</b>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface2"><div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${Math.round((dn / totalLessons) * 100)}%` }} /></div>
        <p className="mt-2 text-sm text-muted">
          {dn} of {totalLessons} lessons completed in {courseTitle} · saved in this browser
        </p>
      </div>

      {questions.map((q, qi) => {
        const chosen = answers[qi];
        return (
          <div className="mb-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5" key={qi}>
            <p className="mb-3 font-bold text-heading">{qi + 1}. {q[0]}</p>
            <div className="grid gap-2">
              {q[1].map((o, oi) => {
                let cls = "min-h-11 w-full cursor-pointer rounded-xl border-[1.5px] border-line bg-bg px-4 py-3 text-left text-[.95rem] text-ink transition enabled:hover:border-brand enabled:hover:bg-brand-soft disabled:cursor-default";
                if (chosen !== undefined) {
                  if (oi === q[2]) cls += " !border-emerald-600 !bg-emerald-50 !text-emerald-900 dark:!bg-emerald-950 dark:!text-emerald-200";
                  else if (oi === chosen) cls += " !border-danger !bg-danger-soft !text-danger";
                  else cls += " opacity-70";
                }
                return (
                  <button key={oi} className={cls} disabled={chosen !== undefined} onClick={() => choose(qi, oi)}>
                    {o}
                  </button>
                );
              })}
            </div>
            <div className={"mt-3 rounded-lg bg-surface2 px-3.5 py-2.5 text-[.92rem] text-muted " + (chosen !== undefined ? "" : "hidden")}><b className="mr-1.5 text-ink">Why</b>{q[3]}</div>
          </div>
        );
      })}

      <p className="my-3 font-bold text-heading" aria-live="polite">
        {finished
          ? `You scored ${score} of ${total}` +
            (score === total
              ? " — full marks. Mark the lesson complete below and move on."
              : " — the explanations above show the reasoning. Re-read those parts of the lesson, then try the quiz again.")
          : ""}
      </p>

      {nextTitle && (
        <>
          {passed ? (
            <div className="rounded-2xl border border-brand bg-brand-soft p-5">
              <p><span className={recPill}>Recommended next</span></p>
              <p className="my-2">
                <b>Lesson {idx + 2} — {nextTitle}</b>
                <br />
                <span className="text-sm text-muted">
                  You scored {best} of {total} on this lesson’s practice quiz, so this is your recommended next step. It is a recommendation, not a lock — every lesson in this course stays open.
                </span>
              </p>
              <Link className={btnPrimary} href={`/courses/${cid}/lessons/${idx + 2}`}>Go to Lesson {idx + 2} →</Link>{" "}
              <Link className={btnGhost} href={`/courses/${cid}`}>Pick any lesson instead</Link>
            </div>
          ) : best !== null ? (
            <div className={RN}>
              <b>Recommended next:</b> score at least {need} of {total} (50%) on this lesson’s practice quiz and Lesson {idx + 2} — {nextTitle} — becomes your recommended next. Nothing is locked:{" "}
              <Link className={btnGhost} href={`/courses/${cid}/lessons/${idx + 2}`}>skip to Lesson {idx + 2} anyway →</Link>
            </div>
          ) : (
            <div className={RN}>
              <b>How the order works:</b> finish this lesson’s practice quiz with at least {need} of {total} (50%) and the next lesson is highlighted as your recommended next — here and on the course page. You can also skip ahead at any time; no lesson is ever locked.
            </div>
          )}
        </>
      )}

      {best !== null && <p className="mt-3 text-sm text-muted">Best score so far on this lesson: {best} of {total}</p>}
      {finished && (
        <p className="mt-3">
          <button
            className={btnGhost}
            onClick={() => {
              setAnswers({});
              setRun((r) => r + 1);
            }}
          >
            Try the quiz again
          </button>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3.5">
        <button
          className={entry?.done ? btnGhost : btnPrimary}
          onClick={() => updateEntry(cid, idx, (e) => ({ ...e, done: !e.done }))}
        >
          {entry?.done ? "✓ Lesson completed — tap to undo" : "Mark this lesson complete"}
        </button>
        {entry?.done ? (
          <span className="text-sm font-bold text-brand-d">Progress saved — the course page and catalog now show it.</span>
        ) : (
          <span className="text-sm text-muted">Finished the reading and the “Try it yourself” exercise? Mark it done.</span>
        )}
      </div>
    </div>
  );
}
