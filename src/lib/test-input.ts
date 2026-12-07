// Tidies what a form or the AI sends before it is saved.

export type QuestionInput = { question: string; options?: string[]; type?: string | null; answer?: number | null };
export type TestInput = {
  title: string;
  description?: string | null;
  duration: number;
  price: number;
  startAt?: Date | string;
  questions: QuestionInput[];
};

const clamp = (n: unknown, low: number, high: number) => Math.min(high, Math.max(low, Math.round(Number(n)) || low));

function cleanQuestion(q: QuestionInput) {
  const raw = q.type === "True/False" ? ["True", "False"] : q.options ?? [];
  const chosen = q.answer ? raw[q.answer - 1] : undefined;
  const options = raw.map((o) => String(o).trim()).filter(Boolean).slice(0, 6);
  const at = chosen ? options.indexOf(String(chosen).trim()) : -1;
  return {
    question: String(q.question ?? "").trim().slice(0, 1000),
    options,
    type: q.type === "True/False" ? "True/False" : options.length ? "MCQS" : "Descriptive",
    answer: at >= 0 ? at + 1 : null,
  };
}

export function cleanTest(input: TestInput) {
  const when = new Date(input.startAt ?? Date.now());
  return {
    fields: {
      title: String(input.title ?? "").trim().slice(0, 120) || "Untitled test",
      description: String(input.description ?? "").trim().slice(0, 500),
      duration: clamp(input.duration, 1, 300),
      price: clamp(input.price, 0, 1000),
      startAt: Number.isNaN(when.getTime()) ? new Date() : when,
    },
    questions: (input.questions ?? []).slice(0, 100).map(cleanQuestion).filter((q) => q.question),
  };
}
