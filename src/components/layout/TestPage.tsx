"use client";
import { useState } from "react";
import { submitAttempt } from "@/actions/test";
import PaperRunner, { type PaperItem, type Picks } from "@/components/exam/PaperRunner";
import { useToast } from "@/components/ui/use-toast";

type Props = { testId: number; title: string; seconds: number; items: PaperItem[] };

/** A signed-in sitting. The right answers stay on the server. */
export default function TestPage({ testId, title, seconds, items }: Props) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  async function handIn(picks: Picks) {
    setBusy(true);
    const answers: Record<number, string> = {};
    for (const item of items) {
      const pick = picks[item.id];
      if (pick === undefined) continue;
      answers[item.id] = typeof pick === "number" ? item.options[pick] : pick;
    }
    // On success the server sends the browser on to the marked paper.
    const result = await submitAttempt(testId, answers);
    if (result?.error) {
      setBusy(false);
      toast({ title: "Not handed in", description: result.error });
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-6">
      <PaperRunner title={title} items={items} seconds={seconds} busy={busy} onFinish={handIn} />
    </div>
  );
}
