"use client";

import Link from "next/link";
import { useState } from "react";
import { doneCount, keyOf, updateEntry, useProgress } from "@/lib/progress";
import type { QuizQ } from "@/lib/types";

type Props = {
  cid: number;
  idx: number; // zero-based lesson index
  courseTitle: string;
  totalLessons: number;
  nextTitle?: string;
  questions: QuizQ[];
};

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
    <div className="practice" key={run}>
      <span className="tag">Practice</span>
      <h2 style={{ fontSize: "1.45rem", marginTop: 10 }}>Check your understanding</h2>
      <p style={{ color: "var(--muted)" }}>
        Answering from memory — retrieval practice — is what makes a lesson stick. Three quick questions on this lesson, with the reasoning shown after each answer.
      </p>
      <div className="prog-wrap" style={{ marginTop: 16 }}>
        <b>Course progress</b>
        <div className="prog-bar"><div className="prog-fill" style={{ width: `${Math.round((dn / totalLessons) * 100)}%` }} /></div>
        <p className="small" style={{ marginTop: 8 }}>
          {dn} of {totalLessons} lessons completed in {courseTitle} · saved in this browser
        </p>
      </div>

      {questions.map((q, qi) => {
        const chosen = answers[qi];
        return (
          <div className="q-box" key={qi}>
            <p className="q-text">{qi + 1}. {q[0]}</p>
            <div className="q-opts">
              {q[1].map((o, oi) => {
                let cls = "q-opt";
                if (chosen !== undefined) {
                  if (oi === q[2]) cls += " right";
                  else if (oi === chosen) cls += " wrong";
                }
                return (
                  <button key={oi} className={cls} disabled={chosen !== undefined} onClick={() => choose(qi, oi)}>
                    {o}
                  </button>
                );
              })}
            </div>
            <div className={"q-why" + (chosen !== undefined ? " show" : "")}><b>Why</b>{q[3]}</div>
          </div>
        );
      })}

      <p className="quiz-score" aria-live="polite">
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
            <div className="recbox">
              <p><span className="rec-pill">Recommended next</span></p>
              <p>
                <b>Lesson {idx + 2} — {nextTitle}</b>
                <br />
                <span className="small">
                  You scored {best} of {total} on this lesson’s practice quiz, so this is your recommended next step. It is a recommendation, not a lock — every lesson in this course stays open.
                </span>
              </p>
              <Link className="btn btn-primary" href={`/courses/${cid}/lessons/${idx + 2}`}>Go to Lesson {idx + 2} →</Link>{" "}
              <Link className="btn btn-ghost" href={`/courses/${cid}`}>Pick any lesson instead</Link>
            </div>
          ) : best !== null ? (
            <div className="rec-note">
              <b>Recommended next:</b> score at least {need} of {total} (50%) on this lesson’s practice quiz and Lesson {idx + 2} — {nextTitle} — becomes your recommended next. Nothing is locked:{" "}
              <Link className="btn btn-ghost" href={`/courses/${cid}/lessons/${idx + 2}`}>skip to Lesson {idx + 2} anyway →</Link>
            </div>
          ) : (
            <div className="rec-note">
              <b>How the order works:</b> finish this lesson’s practice quiz with at least {need} of {total} (50%) and the next lesson is highlighted as your recommended next — here and on the course page. You can also skip ahead at any time; no lesson is ever locked.
            </div>
          )}
        </>
      )}

      {best !== null && <p className="small">Best score so far on this lesson: {best} of {total}</p>}
      {finished && (
        <p>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setAnswers({});
              setRun((r) => r + 1);
            }}
          >
            Try the quiz again
          </button>
        </p>
      )}

      <div className="complete-row">
        <button
          className={"btn " + (entry?.done ? "btn-ghost" : "btn-primary")}
          onClick={() => updateEntry(cid, idx, (e) => ({ ...e, done: !e.done }))}
        >
          {entry?.done ? "✓ Lesson completed — tap to undo" : "Mark this lesson complete"}
        </button>
        {entry?.done ? (
          <span className="lr-done">Progress saved — the course page and catalog now show it.</span>
        ) : (
          <span className="small">Finished the reading and the “Try it yourself” exercise? Mark it done.</span>
        )}
      </div>
    </div>
  );
}
