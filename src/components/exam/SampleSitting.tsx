"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PaperRunner, { type Picks } from "./PaperRunner";
import { clock } from "./format";
import MarkedPaper from "./MarkedPaper";
import { SAMPLE_QUESTIONS, SAMPLE_SECONDS, SAMPLE_TITLE } from "@/lib/sample-test";

/** The free sample paper. Nothing leaves the browser. */
export default function SampleSitting({ waitForFirstAnswer }: { waitForFirstAnswer?: boolean }) {
  const [result, setResult] = useState<{ picks: Picks; timedOut: boolean; secondsUsed: number } | null>(null);
  const [round, setRound] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);

  // The marked paper is longer than the sitting one: bring its score back into view.
  useEffect(() => {
    if (result && (sheet.current?.getBoundingClientRect().top ?? 0) < 0) sheet.current?.scrollIntoView({ block: "start" });
  }, [result]);

  if (!result) {
    return (
      <PaperRunner
        key={round}
        title={SAMPLE_TITLE}
        items={SAMPLE_QUESTIONS.map((q) => ({ id: q.id, text: q.text, options: q.options }))}
        seconds={SAMPLE_SECONDS}
        waitForFirstAnswer={waitForFirstAnswer}
        onFinish={(picks, info) => setResult({ picks, ...info })}
      />
    );
  }

  return (
    <div ref={sheet} className="scroll-mt-4">
    <MarkedPaper
      title="Marked"
      summary={result.timedOut ? "Time ran out." : `Handed in after ${clock(result.secondsUsed)}.`}
      rows={SAMPLE_QUESTIONS.map((q) => {
        const pick = result.picks[q.id];
        return {
          question: q.text,
          options: q.options,
          given: typeof pick === "number" ? q.options[pick] : "",
          correct: q.options[q.answer],
          note: q.explain,
          status: pick === q.answer ? "right" : "wrong",
        };
      })}
    >
      <button type="button" className="btn-form" onClick={() => { setResult(null); setRound(round + 1); }}>
        Sit it again
      </button>
      <Link href="/demo" className="btn-line">Open the demo</Link>
    </MarkedPaper>
    </div>
  );
}
