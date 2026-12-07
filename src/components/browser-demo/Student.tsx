"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  allTests, findTest, formatTime, newId, percentOf, scoreOf, MAX_ATTEMPTS, type DemoTest,
} from "@/lib/browser-demo/store";
import { useDemoStore } from "./DemoStore";
import { btn, btnOutline, card, Missing } from "./ui";
import PaperRunner from "@/components/exam/PaperRunner";
import MarkedPaper from "@/components/exam/MarkedPaper";

export function StudentHome() {
  const { state } = useDemoStore();
  return (
    <>
      <div>
        <h1 className="display text-4xl">Student view</h1>
        <p className="mt-1 text-gray-700">Take a timed test, then review every answer.</p>
      </div>
      <section aria-labelledby="tests-h" className="space-y-3">
        <h2 id="tests-h" className="display text-2xl">Available tests</h2>
        {allTests(state).map((t) => (
          <article key={t.id} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
            <div className="min-w-0">
              <h3 className="break-words font-semibold">{t.title}</h3>
              <p className="break-words text-sm text-gray-600">
                {t.questions.length} question(s), {formatTime(t.seconds)}
                {t.id.startsWith("mine-") ? ", created in this browser" : ", sample"}
              </p>
              {t.description && <p className="break-words text-sm text-gray-700">{t.description}</p>}
            </div>
            <Link href={`/demo/student/test/${t.id}`} className={btn}>Open test</Link>
          </article>
        ))}
      </section>
      <section aria-labelledby="history-h" className="space-y-3">
        <h2 id="history-h" className="display text-2xl">Your history</h2>
        {state.attempts.length === 0 && <p className="text-gray-700">No attempts yet.</p>}
        {state.attempts.map((a) => (
          <article key={a.id} data-testid="attempt" className={`${card} flex flex-wrap items-center justify-between gap-3`}>
            <div className="min-w-0">
              <h3 className="break-words font-semibold">{a.title}</h3>
              <p className="text-sm text-gray-600">
                {scoreOf(a)} / {a.questions.length} ({percentOf(a)} percent), {new Date(a.finishedAt).toLocaleString()}
              </p>
            </div>
            <Link href={`/demo/student/attempt/${a.id}`} className={btnOutline}>Review answers</Link>
          </article>
        ))}
      </section>
    </>
  );
}

export function TakeTest({ id }: { id: string }) {
  const { state } = useDemoStore();
  const test = findTest(state, id);
  if (!test) return <Missing what="test" href="/demo/student" />;
  return <Runner key={test.id} test={test} />;
}

function Runner({ test }: { test: DemoTest }) {
  const { update } = useDemoStore();
  const router = useRouter();

  return (
    <PaperRunner
      title={test.title}
      items={test.questions.map((q) => ({ id: q.id, text: q.text, options: q.options }))}
      seconds={test.seconds}
      waitForFirstAnswer
      onFinish={(picks, info) => {
        const attemptId = newId("try");
        update((s) => ({
          ...s,
          attempts: [
            {
              id: attemptId,
              testId: test.id,
              title: test.title,
              finishedAt: new Date().toISOString(),
              secondsUsed: info.secondsUsed,
              timedOut: info.timedOut,
              picked: picks as Record<string, number>,
              questions: test.questions,
            },
            ...s.attempts,
          ].slice(0, MAX_ATTEMPTS),
        }));
        router.replace(`/demo/student/attempt/${attemptId}`);
      }}
    />
  );
}

export function AttemptReview({ id }: { id: string }) {
  const { state } = useDemoStore();
  const a = state.attempts.find((x) => x.id === id);
  if (!a) return <Missing what="attempt" href="/demo/student" />;
  return (
    <MarkedPaper
      title={a.title}
      summary={`${percentOf(a)} percent. ${a.timedOut ? "Time ran out." : `Handed in after ${formatTime(a.secondsUsed)}.`}`}
      rows={a.questions.map((q) => {
        const chosen: number | undefined = a.picked[q.id];
        return {
          question: q.text,
          options: q.options,
          given: chosen === undefined ? "" : q.options[chosen],
          correct: q.options[q.answer],
          note: q.explain,
          status: chosen === q.answer ? "right" : "wrong",
        };
      })}
    >
      <Link href="/demo/student" className={btn}>Back to tests and history</Link>
      {findTest(state, a.testId) && <Link href={`/demo/student/test/${a.testId}`} className={btnOutline}>Take it again</Link>}
    </MarkedPaper>
  );
}
