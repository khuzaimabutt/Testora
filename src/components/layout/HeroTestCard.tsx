"use client";
import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import ScoreRing from "@/components/common/ScoreRing";

// Designed sample test card. An illustration, not a real attempt: the timer
// ticks and an answer is picked so it reads as live. The real test is /sample-test.
const OPTIONS = ["Stack", "Queue", "Binary tree", "Hash map"];

export default function HeroTestCard() {
  const [left, setLeft] = useState(299);
  const [picked, setPicked] = useState<number | null>(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPicked(null);
    const pick = window.setTimeout(() => setPicked(1), 1800);
    const t = window.setInterval(() => setLeft((v) => (v <= 270 ? 299 : v - 1)), 1000);
    return () => {
      window.clearTimeout(pick);
      window.clearInterval(t);
    };
  }, []);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-gradient-to-br from-red-200 via-orange-100 to-violet-200 sm:-inset-5" />
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">Question 3 of 10</p>
          <p className="flex items-center gap-1.5 rounded-full bg-gray-900 px-3 py-1 font-heading text-sm font-bold tabular-nums text-white">
            <Clock className="h-4 w-4" /> {mm}:{ss}
          </p>
        </div>
        <div className="mt-4 h-2 rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-gray-900" style={{ width: "30%" }} />
        </div>
        <p className="mt-5 font-heading text-lg font-bold text-gray-900">
          Which data structure uses first in, first out ordering?
        </p>
        <ul className="mt-4 grid gap-2.5">
          {OPTIONS.map((o, i) => (
            <li
              key={o}
              className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-sm font-medium text-gray-900 transition-colors duration-300 ${
                picked === i ? "border-gray-900 bg-gray-100" : "border-gray-300"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  picked === i ? "border-gray-900 bg-gray-900 text-white" : "border-gray-400 text-gray-700"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              {o}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between gap-4 border-t pt-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">Sample card</p>
            <p className="mt-1 text-sm text-gray-700">Score so far</p>
          </div>
          <ScoreRing score={2} total={3} size={84} />
        </div>
      </div>
    </div>
  );
}
