"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import {
  SAMPLE_QUESTIONS,
  SAMPLE_SECONDS,
  SAMPLE_TITLE,
} from "@/lib/sample-test";
import Wordmark from "@/components/layout/Wordmark";

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export default function SampleTest() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(SAMPLE_SECONDS);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!started || done) return;
    const t = window.setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setDone(true);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, done]);

  const total = SAMPLE_QUESTIONS.length;
  const score = SAMPLE_QUESTIONS.filter((q) => picked[q.id] === q.answer).length;
  const q = SAMPLE_QUESTIONS[index];

  function restart() {
    setPicked({});
    setIndex(0);
    setLeft(SAMPLE_SECONDS);
    setDone(false);
    setStarted(true);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/" aria-label="Testora home">
            <Wordmark />
          </Link>
          <Link href="/" className="text-sm font-semibold text-gray-900 underline-offset-4 hover:underline">
            Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-10">
        {!started && (
          <section className="rounded-3xl border bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Sample test</p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-gray-900">{SAMPLE_TITLE}</h1>
            <p className="mt-3 text-gray-700">
              {total} multiple-choice questions, {fmt(SAMPLE_SECONDS)} on the clock, and your score the moment you
              finish. No account needed, and nothing is saved.
            </p>
            <button
              onClick={() => setStarted(true)}
              className="mt-8 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            >
              Start the test
            </button>
          </section>
        )}

        {started && !done && (
          <section className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">
                Question {index + 1} of {total}
              </p>
              <p
                className={`flex items-center gap-2 rounded-full px-3 py-1 font-heading font-bold tabular-nums ${
                  left <= 30 ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-900"
                }`}
                aria-label={`Time left ${fmt(left)}`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" /> {fmt(left)}
              </p>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200" aria-hidden="true">
              <div className="h-full bg-gray-900 transition-all" style={{ width: `${((index + 1) / total) * 100}%` }} />
            </div>

            <h1 className="mt-6 font-heading text-xl font-bold text-gray-900 sm:text-2xl">{q.text}</h1>
            <div role="radiogroup" aria-label="Answer options" className="mt-5 grid gap-3">
              {q.options.map((o, i) => {
                const on = picked[q.id] === i;
                return (
                  <button
                    key={o}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setPicked({ ...picked, [q.id]: i })}
                    className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-medium text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                      on ? "border-gray-900 bg-gray-100" : "border-gray-300 bg-white hover:border-gray-500"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${
                        on ? "border-gray-900 bg-gray-900 text-white" : "border-gray-400 text-gray-700"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    {o}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setIndex((v) => Math.max(0, v - 1))}
                disabled={index === 0}
                className="rounded-xl border-2 border-gray-900 bg-white px-5 py-2.5 font-semibold text-gray-900 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
              >
                Previous
              </button>
              {index < total - 1 ? (
                <button
                  onClick={() => setIndex((v) => v + 1)}
                  className="rounded-xl bg-gray-900 px-5 py-2.5 font-semibold text-white hover:bg-black"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => setDone(true)}
                  className="rounded-xl bg-gray-900 px-5 py-2.5 font-semibold text-white hover:bg-black"
                >
                  Finish and see score
                </button>
              )}
            </div>
          </section>
        )}

        {started && done && (
          <section className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8" aria-live="polite">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Your result</p>
            <p className="mt-2 font-heading text-5xl font-bold text-gray-900">
              {score} / {total}
            </p>
            <p className="mt-2 text-gray-700">
              {Math.round((score / total) * 100)} percent. {left === 0 ? "Time ran out." : `Finished with ${fmt(left)} left.`}
            </p>

            <ul className="mt-8 grid gap-4">
              {SAMPLE_QUESTIONS.map((item, n) => {
                const ok = picked[item.id] === item.answer;
                const chosen = picked[item.id];
                return (
                  <li key={item.id} className="rounded-2xl border bg-gray-50 p-4">
                    <p className="flex items-start gap-2 font-semibold text-gray-900">
                      {ok ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-label="Correct" />
                      ) : (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-label="Incorrect" />
                      )}
                      {n + 1}. {item.text}
                    </p>
                    <p className="mt-2 text-sm text-gray-700">
                      Your answer: {chosen === undefined ? "No answer" : item.options[chosen]}
                      {!ok && <> . Correct answer: <strong>{item.options[item.answer]}</strong></>}
                    </p>
                    <p className="mt-1 text-sm text-gray-700">{item.explain}</p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={restart} className="rounded-xl bg-gray-900 px-5 py-2.5 font-semibold text-white hover:bg-black">
                Try again
              </button>
              <Link href="/sign-up" className="rounded-xl border-2 border-gray-900 bg-white px-5 py-2.5 font-semibold text-gray-900">
                Create an account
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
