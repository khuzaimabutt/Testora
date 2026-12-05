import { Clock } from "lucide-react";

// Designed sample test card. Static illustration; the real thing is at /sample-test.
const OPTIONS = ["Stack", "Queue", "Binary tree", "Hash map"];

export default function HeroTestCard() {
  return (
    <div className="relative mx-auto max-w-md" aria-hidden="true">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-red-100 via-orange-50 to-violet-100" />
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">Question 3 of 10</p>
          <p className="flex items-center gap-1.5 rounded-full bg-gray-900 px-3 py-1 font-heading text-sm font-bold tabular-nums text-white">
            <Clock className="h-4 w-4" /> 04:59
          </p>
        </div>
        <div className="mt-4 h-2 rounded-full bg-gray-200">
          <div className="h-full w-3/10 rounded-full bg-gray-900" style={{ width: "30%" }} />
        </div>
        <p className="mt-6 font-heading text-lg font-bold text-gray-900">
          Which data structure uses first in, first out ordering?
        </p>
        <ul className="mt-4 grid gap-2.5">
          {OPTIONS.map((o, i) => (
            <li
              key={o}
              className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-sm font-medium text-gray-900 ${
                i === 1 ? "border-gray-900 bg-gray-100" : "border-gray-300"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  i === 1 ? "border-gray-900 bg-gray-900 text-white" : "border-gray-400 text-gray-700"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              {o}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">Sample card</p>
          <p className="font-heading text-sm font-bold text-gray-900">
            Score so far: <span className="text-green-700">2 / 2</span>
          </p>
        </div>
      </div>
    </div>
  );
}
