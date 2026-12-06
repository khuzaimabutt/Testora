import React from "react";
import Link from "next/link";
import DemoButtons from "@/components/common/DemoButtons";
import HeroTestCard from "./HeroTestCard";

// Facts about the free sample test, stated as numbers (Jaguar-style big tiles). No customer stats.
const FACTS = [
  { big: "5", small: "questions" },
  { big: "3:00", small: "on the clock" },
  { big: "0", small: "accounts needed" },
];

export default function Hero() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-24 sm:px-6 sm:pt-32 lg:min-h-[44rem] lg:grid-cols-12 lg:pt-28">
      <div className="min-w-0 lg:col-span-7">
        <p className="enter inline-flex items-center rounded-full bg-gray-900 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
          Timed multiple-choice tests
        </p>
        <h1 className="enter mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-gray-900 sm:text-6xl xl:text-7xl" style={{ "--d": "60ms" } as React.CSSProperties}>
          Practise exams that feel like the <span className="text-primary">real thing.</span>
        </h1>
        <p className="enter mt-6 max-w-xl text-lg text-gray-800 sm:text-xl" style={{ "--d": "120ms" } as React.CSSProperties}>
          Teachers build and publish tests. Students take them against the clock, get an instant score and review every
          answer.
        </p>
        <div className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--d": "180ms" } as React.CSSProperties}>
          <Link
            href="/sample-test"
            className="inline-flex h-14 items-center justify-center rounded-2xl bg-gray-900 px-8 text-lg font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            Try a 5-question test now
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-14 items-center justify-center rounded-2xl border-2 border-gray-900 bg-white px-8 text-lg font-semibold text-gray-900 hover:bg-gray-900 hover:text-white"
          >
            Get Started
          </Link>
        </div>
        <div className="enter mt-4" style={{ "--d": "240ms" } as React.CSSProperties}>
          <DemoButtons />
        </div>
        <dl className="enter mt-10 grid max-w-lg grid-cols-3 gap-3" style={{ "--d": "300ms" } as React.CSSProperties}>
          {FACTS.map((f) => (
            <div key={f.small} className="flex flex-col-reverse justify-end rounded-2xl border border-gray-200 bg-white p-3 sm:p-4">
              <dt className="mt-1text-xs font-semibold text-gray-600 sm:text-sm">{f.small}</dt>
              <dd className="font-heading text-3xl font-extrabold tabular-nums text-gray-900 sm:text-5xl">{f.big}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-gray-600">About the free sample test.</p>
      </div>
      <div className="min-w-0 lg:col-span-5">
        <HeroTestCard />
      </div>
    </div>
  );
}
