"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import {
  allTests, findTest, formatTime, newId, percentOf, scoreOf, MAX_ATTEMPTS, type DemoTest,
} from "@/lib/browser-demo/store";
import { useDemoStore } from "./DemoStore";
import { btn, btnOutline, card, Missing } from "./ui";
import ScoreRing from "@/components/common/ScoreRing";

export function StudentHome() {
  const { state } = useDemoStore();
  return (
    <>
      <div>
        <h1 className="font-heading text-3xl font-bold">Student view</h1>
        <p className="mt-1 text-gray-700">Take a timed test, then review every answer.</p>
      </div>
      <section aria-labelledby="tests-h" className="space-y-3">
        <h2 id="tests-h" className="font-heading text-xl font-bold">Available tests</h2>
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
        <h2 id="history-h" className="font-heading text-xl font-bold">Your history</h2>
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
  const [deadline, setDeadline] = useState<number | null>(null);
  const [left, setLeft] = useState(test.seconds);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const pickedRef = useRef(picked);
  pickedRef.current = picked;
  const finished = useRef(false);

  const finishRef = useRef<(timedOut: boolean) => void>(() => {});
  finishRef.current = (timedOut: boolean) => {
    if (finished.current || deadline === null) return;
    finished.current = true;
    const remaining = timedOut ? 0 : Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const attemptId = newId("try");
    update((s) => ({
      ...s,
      attempts: [
        {
          id: attemptId,
          testId: test.id,
          title: test.title,
          finishedAt: new Date().toISOString(),
          secondsUsed: test.seconds - remaining,
          timedOut,
          picked: pickedRef.current,
          questions: test.questions,
        },
        ...s.attempts,
      ].slice(0, MAX_ATTEMPTS),
    }));
    router.replace(`/demo/student/attempt/${attemptId}`);
  };

  useEffect(() => {
    if (deadline === null) return;
    // Counting from a fixed deadline stays accurate when the tab is in the background.
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) finishRef.current(true);
    };
    const t = window.setInterval(tick, 250);
    return () => window.clearInterval(t);
  }, [deadline]);

  if (deadline === null) {
    return (
      <section className={card}>
        <p className="text-sm font-bold uppercase tracking-widest text-gray-600">Timed test</p>
        <h1 className="mt-2 break-words font-heading text-3xl font-extrabold sm:text-4xl">{test.title}</h1>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-gray-100 p-3"><p className="font-heading text-3xl font-extrabold tabular-nums">{test.questions.length}</p><p className="text-sm font-semibold text-gray-700">questions</p></div>
          <div className="rounded-2xl bg-gray-100 p-3"><p className="font-heading text-3xl font-extrabold tabular-nums">{formatTime(test.seconds)}</p><p className="text-sm font-semibold text-gray-700">on the clock</p></div>
        </div>
        <p className="mt-3 text-gray-700">
          {test.questions.length} multiple-choice question(s), {formatTime(test.seconds)} on the clock. Your attempt is
          saved when you finish or time runs out. Leaving the page before that discards it.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className={btn} onClick={() => { setLeft(test.seconds); setDeadline(Date.now() + test.seconds * 1000); }}>
            Start the test
          </button>
          <Link href="/demo/student" className={btnOutline}>Back to tests</Link>
        </div>
      </section>
    );
  }

  const total = test.questions.length;
  const q = test.questions[index];
  const answered = Object.keys(picked).length;
  return (
    <section className={card}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-gray-700">Question {index + 1} of {total}</p>
        <p
          role="timer"
          aria-label={`Time left ${formatTime(left)}`}
          className={`flex items-center gap-2 rounded-full px-3 py-1 font-heading font-bold tabular-nums ${left <= 30 ? "bg-red-100 text-red-800" : "bg-gray-100"}`}
        >
          <Clock className="h-4 w-4" aria-hidden="true" /> {formatTime(left)}
        </p>
      </div>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {test.questions.map((s, n) => (
          <div
            key={s.id}
            className={`h-2 min-w-0 flex-1 rounded-full ${n === index ? "bg-gray-900" : picked[s.id] !== undefined ? "bg-gray-500" : "bg-gray-200"}`}
          />
        ))}
      </div>
      <h1 className="mt-6 break-words font-heading text-xl font-bold sm:text-2xl">{q.text}</h1>
      <div role="radiogroup" aria-label="Answer options" className="mt-5 grid gap-3">
        {q.options.map((o, i) => {
          const on = picked[q.id] === i;
          return (
            <button
              key={i}
              role="radio"
              aria-checked={on}
              onClick={() => setPicked({ ...picked, [q.id]: i })}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-medium ${on ? "border-gray-900 bg-gray-100" : "border-gray-300 bg-white hover:border-gray-500"}`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${on ? "border-gray-900 bg-gray-900 text-white" : "border-gray-400"}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="min-w-0 break-words">{o}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-gray-600">{answered} of {total} answered</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button className={btnOutline} disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
        <div className="flex flex-wrap gap-3">
          {index < total - 1 && <button className={btnOutline} onClick={() => setIndex(index + 1)}>Next</button>}
          <button className={btn} onClick={() => finishRef.current(false)}>Finish and see score</button>
        </div>
      </div>
    </section>
  );
}

export function AttemptReview({ id }: { id: string }) {
  const { state } = useDemoStore();
  const a = state.attempts.find((x) => x.id === id);
  if (!a) return <Missing what="attempt" href="/demo/student" />;
  return (
    <section className={card}>
      <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Result</p>
      <h1 className="mt-1 break-words font-heading text-2xl font-bold">{a.title}</h1>
      <div className="mt-4 flex flex-col items-center gap-5 rounded-3xl bg-gray-900 p-6 text-center text-white sm:flex-row sm:text-left">
        <ScoreRing score={scoreOf(a)} total={a.questions.length} size={140} tone="dark" />
        <div className="min-w-0">
          <p className="font-heading text-4xl font-extrabold" data-testid="score">{scoreOf(a)} / {a.questions.length}</p>
          <p className="mt-2 text-gray-200">
            {percentOf(a)} percent. {a.timedOut ? "Time ran out." : `Time used: ${formatTime(a.secondsUsed)}.`}
          </p>
        </div>
      </div>
      <h2 className="mt-8 font-heading text-xl font-bold">Answer review</h2>
      <ul className="mt-3 grid gap-4">
        {a.questions.map((q, n) => {
          const chosen: number | undefined = a.picked[q.id];
          const ok = chosen === q.answer;
          return (
            <li key={q.id} className={`rounded-2xl border border-l-4 bg-gray-50 p-4 ${ok ? "border-l-green-700" : "border-l-red-700"}`}>
              <p className="flex items-start gap-2 font-semibold">
                {ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-label="Correct" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-label="Incorrect" />
                )}
                <span className="min-w-0 break-words">{n + 1}. {q.text}</span>
              </p>
              <p className="mt-2 break-words text-sm text-gray-700">
                Your answer: {chosen === undefined ? "No answer" : q.options[chosen]}
              </p>
              {!ok && <p className="break-words text-sm text-gray-700">Correct answer: <strong>{q.options[q.answer]}</strong></p>}
              {q.explain && <p className="mt-1 break-words text-sm text-gray-700">{q.explain}</p>}
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/demo/student" className={btn}>Back to tests and history</Link>
        {findTest(state, a.testId) && <Link href={`/demo/student/test/${a.testId}`} className={btnOutline}>Take it again</Link>}
      </div>
    </section>
  );
}
