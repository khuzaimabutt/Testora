import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanTest } from "./test-input";

const base = {
  title: "  Maths  ",
  description: "Basics",
  duration: 10,
  price: 5,
  startAt: new Date("2026-01-01"),
  questions: [{ question: "2+2?", options: ["3", "4", " "], type: "MCQS", answer: 2 }],
};

test("keeps a normal test, trimming blanks", () => {
  const out = cleanTest(base);
  assert.equal(out.fields.title, "Maths");
  assert.deepEqual(out.questions[0], { question: "2+2?", options: ["3", "4"], type: "MCQS", answer: 2 });
});

test("clamps silly numbers", () => {
  const out = cleanTest({ ...base, duration: -4, price: -100 });
  assert.equal(out.fields.duration, 1);
  assert.equal(out.fields.price, 0);
  assert.equal(cleanTest({ ...base, duration: 9999, price: 1e9 }).fields.duration, 300);
  assert.equal(cleanTest({ ...base, price: 1e9 }).fields.price, 1000);
});

test("drops an answer that does not point at an option", () => {
  assert.equal(cleanTest({ ...base, questions: [{ ...base.questions[0], answer: 3 }] }).questions[0].answer, null);
});

test("a blank option removed from before the answer moves the answer with it", () => {
  const out = cleanTest({ ...base, questions: [{ question: "q", options: ["", "no", "yes"], type: "MCQS", answer: 3 }] });
  assert.deepEqual([out.questions[0].options, out.questions[0].answer], [["no", "yes"], 2]);
});

test("a question without options is a written one", () => {
  const out = cleanTest({ ...base, questions: [{ question: "Explain.", options: [] }] });
  assert.equal(out.questions[0].type, "Descriptive");
  assert.equal(out.questions[0].answer, null);
});

test("true or false keeps its two choices", () => {
  const out = cleanTest({ ...base, questions: [{ question: "Sky is blue.", options: [], type: "True/False", answer: 1 }] });
  assert.deepEqual([out.questions[0].options, out.questions[0].answer], [["True", "False"], 1]);
});

test("missing title and bad date get safe values", () => {
  const out = cleanTest({ ...base, title: "", startAt: "nonsense" as unknown as Date });
  assert.equal(out.fields.title, "Untitled test");
  assert.ok(out.fields.startAt instanceof Date && !Number.isNaN(out.fields.startAt.getTime()));
});
