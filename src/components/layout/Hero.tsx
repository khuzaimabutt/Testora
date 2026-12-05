import React from "react";
import Link from "next/link";
import DemoButtons from "@/components/common/DemoButtons";
import HeroTestCard from "./HeroTestCard";

export default function Hero() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-10 px-6 pt-28 sm:pt-36 lg:min-h-[44rem] lg:pt-32">
      <div className="min-w-0 lg:col-span-6">
        <h1 className="enter font-heading text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl xl:text-6xl">
          Practise exams that feel like the real thing
        </h1>
        <p className="enter mt-5 max-w-xl text-lg text-gray-700" style={{ "--d": "80ms" } as React.CSSProperties}>
          Timed multiple-choice tests with an instant score. Teachers build and publish tests, students take them and
          review every answer.
        </p>
        <div className="enter mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "160ms" } as React.CSSProperties}>
          <Link
            href="/sign-up"
            className="inline-flex h-12 items-center rounded-xl bg-gray-900 px-6 font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            Get Started
          </Link>
          <Link
            href="/sample-test"
            className="inline-flex h-12 items-center rounded-xl border-2 border-gray-900 bg-white px-6 font-semibold text-gray-900 hover:bg-gray-900 hover:text-white"
          >
            Try a sample test
          </Link>
        </div>
        <div className="enter mt-4" style={{ "--d": "220ms" } as React.CSSProperties}>
          <DemoButtons />
        </div>
      </div>
      <div className="min-w-0 lg:col-span-6">
        <HeroTestCard />
      </div>
    </div>
  );
}
