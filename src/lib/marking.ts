// Marks a paper from the teacher's stored answers. `answer` is the 1-based number of the right option.

export type PaperQuestion = {
  id: number;
  question: string;
  options: string[];
  type: string | null;
  answer: number | null;
};

export type Marked = {
  id: number;
  question: string;
  options: string[];
  type: string;
  given: string;
  correct: string;
  note: string;
  status: "right" | "wrong" | "unmarked";
};

export function markPaper(questions: PaperQuestion[], answers: Record<number, string>): Marked[] {
  return questions.map((q) => {
    const given = (answers[q.id] ?? "").slice(0, 2000);
    const correct = q.answer ? q.options[q.answer - 1] ?? "" : "";
    return {
      id: q.id,
      question: q.question,
      options: q.options,
      type: q.type ?? "MCQS",
      given,
      correct,
      note: "",
      status: !correct ? "unmarked" : given === correct ? "right" : "wrong",
    };
  });
}

export function summarise(marked: Marked[]) {
  const counted = marked.filter((m) => m.status !== "unmarked");
  return {
    got: counted.filter((m) => m.status === "right").length,
    total: counted.length,
    unmarked: marked.length - counted.length,
  };
}
