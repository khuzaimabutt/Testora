import { letter } from "./PaperRunner";

export type MarkedRow = {
  question: string;
  options: string[];
  given: string;
  correct: string;
  note?: string;
  status: "right" | "wrong" | "unmarked";
};

type Props = {
  title: string;
  rows: MarkedRow[];
  summary?: string;
  children?: React.ReactNode;
};

/** The paper handed back: score circled in red pen, then each answer checked. */
export default function MarkedPaper({ title, rows, summary, children }: Props) {
  const marked = rows.filter((r) => r.status !== "unmarked");
  const got = marked.filter((r) => r.status === "right").length;
  const unmarked = rows.length - marked.length;

  return (
    <section className="sheet text-ink">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink px-4 py-4 pl-10 sm:px-6 sm:pl-12">
        <div className="min-w-0">
          <h1 className="display break-words text-2xl leading-tight">{title}</h1>
          {summary && <p className="mt-1 text-sm text-ink/70">{summary}</p>}
        </div>
        {marked.length > 0 && (
          <p className="relative shrink-0 px-6 py-3" aria-label={`Score ${got} out of ${marked.length}`}>
            <span data-testid="score" className="display text-4xl tabular-nums text-form">{got}/{marked.length}</span>
            <svg className="pen pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 120 70" preserveAspectRatio="none" aria-hidden>
              <path d="M70 6C38 2 8 14 6 34s24 32 56 31 54-15 52-34S86 6 52 10" pathLength={1} />
            </svg>
          </p>
        )}
      </header>

      <ol className="divide-y divide-form-line px-4 pl-10 sm:px-6 sm:pl-12">
        {rows.map((r, n) => (
          <li key={n} className="py-4">
            <p className="flex items-start gap-3 font-semibold">
              <span
                className={`display w-6 shrink-0 text-xl leading-6 ${r.status === "right" ? "text-tick" : r.status === "wrong" ? "text-form" : "text-ink/40"}`}
                aria-label={r.status === "right" ? "Right" : r.status === "wrong" ? "Wrong" : "Not marked"}
              >
                {r.status === "right" ? "✓" : r.status === "wrong" ? "✗" : "?"}
              </span>
              <span className="min-w-0 break-words">{n + 1}. {r.question}</span>
            </p>
            <div className="ml-9 mt-2 space-y-1.5 text-sm">
              {r.options.length ? (
                r.options.map((option, i) => (
                  <p key={i} className="flex items-center gap-2.5">
                    <span className={`bubble bubble-sm ${option === r.given ? "bubble-filled" : ""} ${option === r.correct ? "bubble-answer" : ""}`}>{letter(i)}</span>
                    <span className={`min-w-0 break-words ${option === r.correct ? "font-semibold text-tick" : ""}`}>{option}</span>
                  </p>
                ))
              ) : (
                <p className="whitespace-pre-line break-words">{r.given || "No answer"}</p>
              )}
              {!r.given && r.options.length > 0 && <p className="text-form">Left blank</p>}
              {r.note && <p className="break-words text-ink/70">{r.note}</p>}
            </div>
          </li>
        ))}
      </ol>

      {unmarked > 0 && (
        <p className="border-t border-form-line px-4 py-3 pl-10 text-sm text-ink/70 sm:px-6 sm:pl-12">
          {unmarked === 1 ? "One answer has" : `${unmarked} answers have`} no mark yet and {unmarked === 1 ? "is" : "are"} left out of the score.
        </p>
      )}
      {children && <footer className="flex flex-wrap gap-2 border-t-2 border-ink px-4 py-4 pl-10 sm:px-6 sm:pl-12">{children}</footer>}
    </section>
  );
}
