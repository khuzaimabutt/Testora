"use client";
import { useFormState, useFormStatus } from "react-dom";
import { createAiTest } from "@/actions/test";

function Draft() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-form" disabled={pending}>
      {pending ? "Writing the test..." : "Draft the test"}
    </button>
  );
}

/** Describe a test and get a draft to check, edit and publish. */
export default function Chat() {
  const [problem, formAction] = useFormState(createAiTest, null);
  return (
    <form action={formAction} className="sheet mx-auto mt-8 max-w-2xl p-6 pl-12 text-ink">
      <h1 className="display text-3xl">Draft a test with AI</h1>
      <p className="mt-2 text-sm text-ink/70">
        Say what it covers, how many questions, the minutes allowed and the price. It is saved as a draft for you to check
        before publishing.
      </p>
      <textarea
        name="test"
        required
        maxLength={2000}
        rows={5}
        aria-label="Describe the test"
        placeholder="Five multiple-choice questions on the water cycle, 10 minutes, free."
        className="mt-4 w-full border border-form-line bg-form-tint p-3 focus:border-form focus:outline-none"
      />
      {problem && <p role="alert" className="mt-2 text-sm font-semibold text-form-dark">{problem}</p>}
      <div className="mt-3">
        <Draft />
      </div>
    </form>
  );
}
