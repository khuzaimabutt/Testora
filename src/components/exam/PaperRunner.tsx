"use client";
import { useEffect, useRef, useState } from "react";

export type PaperItem = { id: number; text: string; options: string[] };
export type Picks = Record<number, number | string>;

export const letter = (i: number) => String.fromCharCode(65 + i);
export const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type Props = {
  title: string;
  items: PaperItem[];
  seconds: number;
  /** Start the clock when the first answer is marked, not on load. */
  waitForFirstAnswer?: boolean;
  busy?: boolean;
  onFinish: (picks: Picks, info: { timedOut: boolean; secondsUsed: number }) => void;
};

/** A timed paper: one question at a time, with the answer sheet underneath. */
export default function PaperRunner({ title, items, seconds, waitForFirstAnswer, busy, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [deadline, setDeadline] = useState<number | null>(null);
  const [left, setLeft] = useState(seconds);
  const latest = useRef(picks);
  latest.current = picks;
  const done = useRef(false);

  useEffect(() => {
    if (!waitForFirstAnswer) setDeadline(Date.now() + seconds * 1000);
  }, [waitForFirstAnswer, seconds]);

  const finish = useRef<(timedOut: boolean) => void>(() => {});
  finish.current = (timedOut) => {
    if (done.current) return;
    done.current = true;
    const remaining = timedOut || deadline === null ? (timedOut ? 0 : seconds) : Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    onFinish(latest.current, { timedOut, secondsUsed: seconds - remaining });
  };

  useEffect(() => {
    if (deadline === null) return;
    // Counting down to a fixed time stays right when the tab is in the background.
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) finish.current(true);
    };
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);

  if (!items.length) return <p className="sheet p-6 pl-10 font-semibold">This paper has no questions yet.</p>;

  const item = items[index];
  const answered = items.filter((q) => picks[q.id] !== undefined && picks[q.id] !== "").length;
  const mark = (value: number | string) => {
    if (deadline === null) setDeadline(Date.now() + seconds * 1000);
    setPicks((p) => ({ ...p, [item.id]: value }));
  };

  return (
    <section className="sheet text-ink" aria-label={title}>
      <header className="flex items-start justify-between gap-4 border-b-2 border-ink px-4 py-3 pl-10 sm:px-6 sm:pl-12">
        <div className="min-w-0">
          <p className="display truncate text-lg leading-tight">{title}</p>
          <p className="text-sm text-ink/70">Question {index + 1} of {items.length}</p>
        </div>
        <p role="timer" aria-label={`Time left ${clock(left)}`} className={`display shrink-0 text-3xl tabular-nums ${left <= 30 ? "text-form" : ""}`}>
          {clock(left)}
        </p>
      </header>

      <div className="px-4 py-5 pl-10 sm:px-6 sm:pl-12">
        <p className="min-h-[3.5rem] break-words text-lg font-semibold leading-snug">{item.text}</p>
        {item.options.length ? (
          <div role="radiogroup" aria-label="Answer options" className="mt-3 divide-y divide-form-line border-y border-form-line">
            {item.options.map((option, i) => {
              const on = picks[item.id] === i;
              return (
                <button key={i} type="button" role="radio" aria-checked={on} onClick={() => mark(i)} className="flex w-full items-center gap-3 py-2.5 text-left hover:bg-form-tint">
                  <span className={`bubble ${on ? "bubble-filled" : ""}`}>{letter(i)}</span>
                  <span className="min-w-0 break-words">{option}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <textarea
            aria-label="Your answer"
            rows={4}
            value={String(picks[item.id] ?? "")}
            onChange={(e) => mark(e.target.value)}
            className="mt-3 w-full border border-form-line bg-form-tint p-3 focus:border-form focus:outline-none"
            placeholder="Write your answer"
          />
        )}

        <nav aria-label="Answer sheet" className="mt-4 flex flex-wrap gap-1.5">
          {items.map((q, n) => {
            const filled = picks[q.id] !== undefined && picks[q.id] !== "";
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setIndex(n)}
                aria-current={n === index ? "step" : undefined}
                aria-label={`Question ${n + 1}${filled ? ", answered" : ""}`}
                className={`h-8 min-w-8 border-2 px-1 text-sm font-semibold tabular-nums ${filled ? "border-graphite bg-graphite text-white" : "border-form-line"} ${n === index ? "outline outline-2 outline-offset-2 outline-form" : ""}`}
              >
                {n + 1}
              </button>
            );
          })}
        </nav>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink/70">{answered} of {items.length} answered</p>
          <div className="flex gap-2">
            {index > 0 && <button type="button" className="btn-line" onClick={() => setIndex(index - 1)}>Back</button>}
            {index < items.length - 1 && <button type="button" className="btn-line" onClick={() => setIndex(index + 1)}>Next</button>}
            <button type="button" className="btn-form" disabled={busy || answered === 0} onClick={() => finish.current(false)}>
              {busy ? "Marking..." : "Hand in"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
