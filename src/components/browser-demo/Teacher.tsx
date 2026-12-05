"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  allTests, blankDraft, blankQuestion, findTest, formatTime, scoreOf, testFromDraft, validateDraft,
  MAX_OPTIONS, MAX_QUESTIONS, type Draft,
} from "@/lib/browser-demo/store";
import { useDemoStore } from "./DemoStore";
import { btn, btnOutline, card, Missing } from "./ui";

export function TeacherHome() {
  const { state, update } = useDemoStore();
  function remove(id: string, title: string) {
    if (window.confirm(`Delete "${title}" from this browser?`)) {
      update((s) => ({ ...s, tests: s.tests.filter((t) => t.id !== id) }));
    }
  }
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-bold">Teacher view</h1>
          <p className="mt-1 text-gray-700">Write a test, preview it, then take it as a student.</p>
        </div>
        <Link href="/demo/teacher/new" className={btn}>Create a test</Link>
      </div>
      {state.tests.length === 0 && <p className="text-gray-700">You have not created a test yet. The samples are listed below.</p>}
      {allTests(state).map((t) => {
        const tries = state.attempts.filter((a) => a.testId === t.id);
        const best = tries.length ? Math.max(...tries.map(scoreOf)) : null;
        const mine = t.id.startsWith("mine-");
        return (
          <article key={t.id} className={card}>
            <h2 className="break-words font-semibold">{t.title}</h2>
            <p className="text-sm text-gray-600">
              {mine ? "Created in this browser" : "Sample"}, {t.questions.length} question(s), {formatTime(t.seconds)}.
              {" "}Attempts here: {tries.length}{best === null ? "" : `, best ${best} / ${t.questions.length}`}
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href={`/demo/teacher/preview/${t.id}`} className={btnOutline}>Preview</Link>
              <Link href={`/demo/student/test/${t.id}`} className={btnOutline}>Take it</Link>
              {mine && <button className={btnOutline} onClick={() => remove(t.id, t.title)}>Delete</button>}
            </div>
          </article>
        );
      })}
    </>
  );
}

export function TeacherPreview({ id }: { id: string }) {
  const { state } = useDemoStore();
  const t = findTest(state, id);
  if (!t) return <Missing what="test" href="/demo/teacher" />;
  return (
    <section className={card}>
      <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Teacher preview, answers shown</p>
      <h1 className="mt-1 break-words font-heading text-2xl font-bold">{t.title}</h1>
      {t.description && <p className="break-words text-gray-700">{t.description}</p>}
      <p className="mt-1 text-sm text-gray-600">{t.questions.length} question(s), {formatTime(t.seconds)}</p>
      <ol className="mt-6 grid gap-4">
        {t.questions.map((q, n) => (
          <li key={q.id} className="rounded-2xl border bg-gray-50 p-4">
            <p className="break-words font-semibold">{n + 1}. {q.text}</p>
            <ul className="mt-2 space-y-1 text-sm">
              {q.options.map((o, i) => (
                <li key={i} className={`break-words ${i === q.answer ? "font-bold text-green-800" : "text-gray-700"}`}>
                  {String.fromCharCode(65 + i)}. {o}{i === q.answer ? " (correct)" : ""}
                </li>
              ))}
            </ul>
            {q.explain && <p className="mt-2 break-words text-sm text-gray-700">{q.explain}</p>}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/demo/student/test/${t.id}`} className={btn}>Take this test</Link>
        <Link href="/demo/teacher" className={btnOutline}>Back to teacher view</Link>
      </div>
    </section>
  );
}

export function TestBuilder() {
  const { update } = useDemoStore();
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(blankDraft);
  const [errors, setErrors] = useState<string[]>([]);

  const setQuestion = (i: number, patch: Partial<Draft["questions"][number]>) =>
    setDraft((d) => ({ ...d, questions: d.questions.map((q, n) => (n === i ? { ...q, ...patch } : q)) }));

  function save(e: FormEvent) {
    e.preventDefault();
    const found = validateDraft(draft);
    setErrors(found);
    if (found.length) return;
    const test = testFromDraft(draft);
    update((s) => ({ ...s, tests: [test, ...s.tests] }));
    router.push(`/demo/teacher/preview/${test.id}`);
  }

  return (
    <form onSubmit={save} noValidate className="space-y-5">
      <h1 className="font-heading text-3xl font-bold">Create a test</h1>
      <div className={`${card} grid gap-4`}>
        <div>
          <Label htmlFor="t-title">Title</Label>
          <Input id="t-title" maxLength={100} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="t-desc">Description (optional)</Label>
          <Input id="t-desc" maxLength={200} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
        </div>
        <div className="max-w-40">
          <Label htmlFor="t-min">Time limit (minutes)</Label>
          <Input id="t-min" type="number" min={1} max={180} value={draft.minutes} onChange={(e) => setDraft({ ...draft, minutes: e.target.value })} />
        </div>
      </div>

      {draft.questions.map((q, i) => (
        <fieldset key={i} className={`${card} min-w-0`}>
          <legend className="sr-only">Question {i + 1}</legend>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor={`q-${i}`} className="font-heading text-lg font-bold">Question {i + 1}</Label>
            {draft.questions.length > 1 && (
              <button type="button" className="text-sm font-semibold underline" onClick={() => setDraft({ ...draft, questions: draft.questions.filter((_, n) => n !== i) })}>
                Remove question
              </button>
            )}
          </div>
          <Textarea id={`q-${i}`} className="mt-2" maxLength={500} value={q.text} onChange={(e) => setQuestion(i, { text: e.target.value })} />
          <p className="mt-3 text-sm text-gray-600">Select the circle next to the correct option.</p>
          <div className="mt-2 grid gap-2">
            {q.options.map((o, k) => (
              <div key={k} className="flex items-center gap-2">
                <input type="radio" name={`correct-${i}`} className="h-5 w-5 shrink-0 accent-gray-900" checked={q.answer === k} onChange={() => setQuestion(i, { answer: k })} aria-label={`Question ${i + 1}: option ${k + 1} is correct`} />
                <Input aria-label={`Question ${i + 1} option ${k + 1}`} placeholder={`Option ${k + 1}`} maxLength={200} value={o} onChange={(e) => setQuestion(i, { options: q.options.map((x, n) => (n === k ? e.target.value : x)) })} />
                {q.options.length > 2 && (
                  <button type="button" className="shrink-0 text-sm font-semibold underline" aria-label={`Remove option ${k + 1} from question ${i + 1}`}
                    onClick={() => setQuestion(i, { options: q.options.filter((_, n) => n !== k), answer: q.answer === k ? -1 : q.answer > k ? q.answer - 1 : q.answer })}>
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          {q.options.length < MAX_OPTIONS && (
            <button type="button" className="mt-2 text-sm font-semibold underline" onClick={() => setQuestion(i, { options: [...q.options, ""] })}>
              Add option
            </button>
          )}
          <div className="mt-3">
            <Label htmlFor={`e-${i}`}>Explanation (optional)</Label>
            <Input id={`e-${i}`} maxLength={300} value={q.explain} onChange={(e) => setQuestion(i, { explain: e.target.value })} />
          </div>
        </fieldset>
      ))}

      {errors.length > 0 && (
        <ul role="alert" className="list-disc rounded-xl border-2 border-red-300 bg-red-50 py-3 pl-8 pr-4 text-sm text-red-900">
          {errors.map((m) => <li key={m}>{m}</li>)}
        </ul>
      )}
      <div className="flex flex-wrap gap-3">
        <button type="button" className={btnOutline} disabled={draft.questions.length >= MAX_QUESTIONS} onClick={() => setDraft({ ...draft, questions: [...draft.questions, blankQuestion()] })}>
          Add question
        </button>
        <button type="submit" className={btn}>Save and preview</button>
        <Link href="/demo/teacher" className={btnOutline}>Cancel</Link>
      </div>
    </form>
  );
}
