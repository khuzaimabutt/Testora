// Browser-only demo mode: sample tests, visitor-made tests and attempts in localStorage.
// Nothing here may import the database client, server actions or the auth SDK.
import { SAMPLE_QUESTIONS, SAMPLE_SECONDS, SAMPLE_TITLE } from "@/lib/sample-test";

export const STORAGE_KEY = "testora-demo-v1";
export const MAX_QUESTIONS = 30;
export const MAX_OPTIONS = 6;
export const MAX_ATTEMPTS = 50;

export type DemoQuestion = {
  id: number;
  text: string;
  options: string[];
  answer: number; // index into options
  explain: string;
};

export type DemoTest = {
  id: string;
  title: string;
  description: string;
  seconds: number;
  questions: DemoQuestion[];
};

export type Attempt = {
  id: string;
  testId: string;
  title: string;
  finishedAt: string; // ISO timestamp
  secondsUsed: number;
  timedOut: boolean;
  picked: Record<string, number>; // question id -> option index
  questions: DemoQuestion[]; // copy, so review still works if the test is deleted
};

export type DemoState = { version: 1; tests: DemoTest[]; attempts: Attempt[] };

export const SAMPLE_TESTS: DemoTest[] = [
  {
    id: "sample-general",
    title: SAMPLE_TITLE,
    description: "Computing, arithmetic and science basics.",
    seconds: SAMPLE_SECONDS,
    questions: SAMPLE_QUESTIONS,
  },
  {
    id: "sample-maths",
    title: "Basic maths sample test",
    description: "Percentages, fractions and simple equations.",
    seconds: 240,
    questions: [
      { id: 1, text: "What is 25 percent of 80?", options: ["15", "20", "25", "40"], answer: 1, explain: "25 percent is one quarter, and 80 / 4 = 20." },
      { id: 2, text: "Solve for x: 2x + 6 = 14", options: ["2", "4", "7", "10"], answer: 1, explain: "Subtract 6 to get 2x = 8, then divide by 2." },
      { id: 3, text: "Which fraction equals 0.75?", options: ["1/2", "2/3", "3/4", "4/5"], answer: 2, explain: "3 divided by 4 is 0.75." },
      { id: 4, text: "What is the perimeter of a square with side 5?", options: ["10", "20", "25", "15"], answer: 1, explain: "A square has four equal sides: 4 x 5 = 20." },
    ],
  },
  {
    id: "sample-web",
    title: "Web basics sample test",
    description: "A short quiz on how web pages work.",
    seconds: 180,
    questions: [
      { id: 1, text: "What does HTML mainly describe?", options: ["Page structure", "Database tables", "Network cables", "Image compression"], answer: 0, explain: "HTML marks up the structure and content of a page." },
      { id: 2, text: "Which language is mainly used to style web pages?", options: ["SQL", "CSS", "SMTP", "DNS"], answer: 1, explain: "CSS controls layout, colour and typography." },
      { id: 3, text: "What does the S in HTTPS stand for?", options: ["Simple", "Static", "Secure", "Server"], answer: 2, explain: "HTTPS is HTTP over an encrypted connection." },
    ],
  },
];

export const emptyState = (): DemoState => ({ version: 1, tests: [], attempts: [] });

function isQuestion(q: any): q is DemoQuestion {
  return !!q && typeof q.id === "number" && typeof q.text === "string" && Array.isArray(q.options) &&
    q.options.every((o: unknown) => typeof o === "string") && typeof q.answer === "number" && typeof q.explain === "string";
}

const hasQuestions = (x: any) => Array.isArray(x?.questions) && x.questions.length > 0 && x.questions.every(isQuestion);

export function parseState(raw: string | null): DemoState {
  if (!raw) return emptyState();
  try {
    const s = JSON.parse(raw);
    if (s?.version !== 1 || !Array.isArray(s.tests) || !Array.isArray(s.attempts)) return emptyState();
    return {
      version: 1,
      tests: s.tests.filter((t: any) => typeof t?.id === "string" && typeof t.title === "string" && t.seconds > 0 && hasQuestions(t)),
      attempts: s.attempts.filter((a: any) => typeof a?.id === "string" && typeof a.title === "string" && !!a.picked && hasQuestions(a)),
    };
  } catch {
    return emptyState();
  }
}

export function loadState(): DemoState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyState();
  }
}

export function saveState(s: DemoState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const allTests = (s: DemoState) => [...s.tests, ...SAMPLE_TESTS];
export const findTest = (s: DemoState, id: string) => allTests(s).find((t) => t.id === id);

export const scoreOf = (a: Pick<Attempt, "questions" | "picked">) =>
  a.questions.filter((q) => a.picked[q.id] === q.answer).length;

export const percentOf = (a: Pick<Attempt, "questions" | "picked">) =>
  Math.round((scoreOf(a) / a.questions.length) * 100);

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export type Draft = {
  title: string;
  description: string;
  minutes: string;
  questions: { text: string; options: string[]; answer: number; explain: string }[];
};

export const blankQuestion = (): Draft["questions"][number] => ({ text: "", options: ["", ""], answer: -1, explain: "" });
export const blankDraft = (): Draft => ({ title: "", description: "", minutes: "5", questions: [blankQuestion()] });

export function validateDraft(d: Draft): string[] {
  const errors: string[] = [];
  if (!d.title.trim()) errors.push("Give the test a title.");
  const minutes = Number(d.minutes);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) errors.push("Time limit must be a whole number from 1 to 180 minutes.");
  if (d.questions.length === 0) errors.push("Add at least one question.");
  d.questions.forEach((q, i) => {
    const n = `Question ${i + 1}`;
    const options = q.options.map((o) => o.trim());
    if (!q.text.trim()) errors.push(`${n}: write the question.`);
    if (options.length < 2 || options.some((o) => !o)) errors.push(`${n}: fill in every option (at least two).`);
    else if (new Set(options.map((o) => o.toLowerCase())).size !== options.length) errors.push(`${n}: options must be different.`);
    if (q.answer < 0 || q.answer >= options.length) errors.push(`${n}: mark the correct option.`);
  });
  return errors;
}

export function testFromDraft(d: Draft): DemoTest {
  return {
    id: newId("mine"),
    title: d.title.trim(),
    description: d.description.trim(),
    seconds: Number(d.minutes) * 60,
    questions: d.questions.map((q, i) => ({
      id: i + 1,
      text: q.text.trim(),
      options: q.options.map((o) => o.trim()),
      answer: q.answer,
      explain: q.explain.trim(),
    })),
  };
}
