"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { SAMPLE_QUESTIONS } from "@/lib/sample-test";

const SECONDS = 15;
const Q = SAMPLE_QUESTIONS[3];

// A real, playable one-question timed test on the home page (free first step).
export default function MiniQuestion() {
  const [started, setStarted] = useState(false);
  const [left, setLeft] = useState(SECONDS);
  const [picked, setPicked] = useState<number | null>(null);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (!started || over) return;
    const t = window.setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setOver(true);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, over]);

  function choose(i: number) {
    if (over) return;
    setPicked(i);
    setOver(true);
  }
  function again() {
    setStarted(true);
    setLeft(SECONDS);
    setPicked(null);
    setOver(false);
  }

  const right = picked === Q.answer;
  const pct = (left / SECONDS) * 100;

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xl sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-gray-700">Free first step: 1 question</p>
        <p
          role="timer"
          aria-label={`Time left ${left} seconds`}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-heading text-sm font-bold tabular-nums ${
            started && !over && left <= 5 ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-900"
          }`}
        >
          <Clock className="h-4 w-4" aria-hidden="true" /> 00:{String(left).padStart(2, "0")}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200" aria-hidden="true">
        <div className="h-full bg-gray-900 transition-[width] duration-1000 ease-linear" style={{ width: `${started || over ? pct : 100}%` }} />
      </div>
      <h3 className="mt-5 font-heading text-xl font-bold text-gray-900">{Q.text}</h3>
      {!started && !over ? (
        <button
          onClick={() => setStarted(true)}
          className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-gray-900 px-6 font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 sm:w-auto"
        >
          Start the 15 second clock
        </button>
      ) : (
        <div role="radiogroup" aria-label="Answer options" className="mt-4 grid grid-cols-2 gap-3">
          {Q.options.map((o, i) => {
            const isAnswer = over && i === Q.answer;
            const isWrong = over && picked === i && i !== Q.answer;
            return (
              <button
                key={o}
                role="radio"
                aria-checked={picked === i}
                disabled={over}
                onClick={() => choose(i)}
                className={`rounded-xl border-2 px-4 py-3 text-left font-heading text-lg font-bold tabular-nums transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                  isAnswer
                    ? "border-green-700 bg-green-50 text-green-900"
                    : isWrong
                    ? "border-red-700 bg-red-50 text-red-900"
                    : "border-gray-300 bg-white text-gray-900 hover:border-gray-900 disabled:hover:border-gray-300"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
      )}
      <div aria-live="polite" className="mt-4 min-h-[3.5rem]">
        {over && (
          <>
            <p className="flex items-start gap-2 font-semibold text-gray-900">
              {right ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
              )}
              {picked === null ? "Time ran out." : right ? "Correct." : "Not quite."} {Q.explain}
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={again} className="text-sm font-semibold text-gray-900 underline underline-offset-4">
                Try again
              </button>
              <Link
                href="/sample-test"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gray-900 px-5 font-semibold text-white hover:bg-black"
              >
                Take the full 5-question test
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
