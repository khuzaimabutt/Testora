import { test } from "node:test";
import assert from "node:assert/strict";
import { canManageTest, canSitTest, canSeePerson, isSignupRole, paymentMatches } from "./access";
import { markPaper, summarise } from "./marking";

const paper = { userId: "teacher-1", published: true, price: 5 };

test("only the owning instructor or an admin may change a test", () => {
  assert.equal(canManageTest({ id: "teacher-1", role: "instructor" }, paper), true);
  assert.equal(canManageTest({ id: "teacher-2", role: "instructor" }, paper), false);
  assert.equal(canManageTest({ id: "teacher-1", role: "student" }, paper), false);
  assert.equal(canManageTest({ id: "x", role: "admin" }, paper), true);
  assert.equal(canManageTest({ id: "teacher-1", role: undefined }, paper), false);
});

test("a student sits a published test only after paying, unless it is free", () => {
  const student = { id: "s", role: "student" };
  assert.equal(canSitTest(student, paper, false), false);
  assert.equal(canSitTest(student, paper, true), true);
  assert.equal(canSitTest(student, { ...paper, price: 0 }, false), true);
  assert.equal(canSitTest(student, { ...paper, published: false }, true), false);
});

test("the owner may try their own draft; nobody signed out may sit anything", () => {
  assert.equal(canSitTest({ id: "teacher-1", role: "instructor" }, { ...paper, published: false }, false), true);
  assert.equal(canSitTest({ id: "", role: undefined }, { ...paper, price: 0 }, false), false);
});

test("personal records are for the person or an admin", () => {
  assert.equal(canSeePerson({ id: "a", role: "student" }, "a"), true);
  assert.equal(canSeePerson({ id: "a", role: "instructor" }, "b"), false);
  assert.equal(canSeePerson({ id: "a", role: "admin" }, "b"), true);
});

test("nobody can sign themselves up as admin", () => {
  assert.equal(isSignupRole("student"), true);
  assert.equal(isSignupRole("instructor"), true);
  assert.equal(isSignupRole("admin"), false);
  assert.equal(isSignupRole(""), false);
});

const questions = [
  { id: 1, question: "2 + 2?", options: ["3", "4"], type: "MCQS", answer: 2 },
  { id: 2, question: "Capital of France?", options: ["Paris", "Rome"], type: "MCQS", answer: 1 },
  { id: 3, question: "Explain a queue.", options: [], type: "Descriptive", answer: null },
];

test("stored answers are marked on the server", () => {
  const marked = markPaper(questions, { 1: "4", 2: "Rome" });
  assert.deepEqual(
    marked.map((m) => [m.status, m.correct]),
    [["right", "4"], ["wrong", "Paris"], ["unmarked", ""]]
  );
});

test("a skipped question with a stored answer is wrong, not unmarked", () => {
  assert.equal(markPaper(questions, {})[0].status, "wrong");
});

test("an out-of-range stored answer leaves the question unmarked", () => {
  assert.equal(markPaper([{ ...questions[0], answer: 7 }], { 1: "4" })[0].status, "unmarked");
  assert.equal(markPaper([{ ...questions[0], answer: 0 }], { 1: "4" })[0].status, "unmarked");
});

test("the score counts only questions that were marked", () => {
  assert.deepEqual(summarise(markPaper(questions, { 1: "4", 2: "Paris" })), { got: 2, total: 2, unmarked: 1 });
});

test("a payment counts only if it succeeded, for this test, by this person, for the full price", () => {
  const intent = { status: "succeeded", amount_received: 500, metadata: { testId: "7", userId: "s" } };
  const want = { testId: 7, userId: "s", price: 5 };
  assert.equal(paymentMatches(intent, want), true);
  assert.equal(paymentMatches({ ...intent, status: "processing" }, want), false);
  assert.equal(paymentMatches({ ...intent, amount_received: 100 }, want), false);
  assert.equal(paymentMatches(intent, { ...want, testId: 8 }), false);
  assert.equal(paymentMatches(intent, { ...want, userId: "other" }), false);
  assert.equal(paymentMatches({ ...intent, metadata: {} }, want), false);
});
