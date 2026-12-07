import Link from "next/link";
import { redirect } from "next/navigation";
import { getRecentTestResult, getSpecificTest } from "@/lib/queries";
import MarkedPaper from "@/components/exam/MarkedPaper";
import Celebrate from "@/components/motion/Celebrate";

export default async function TestResultPage({ params }: { params: { id: string } }) {
  const id = Number(params.id) || 0;
  const [result, test] = await Promise.all([getRecentTestResult(id), getSpecificTest(id)]);
  if (!result) redirect("/dashboard/test");

  const rows = result.questions.map((q) => ({
    question: q.question,
    options: q.type === "True/False" ? ["True", "False"] : q.options,
    given: q.userAnswer,
    correct: q.correctAnswer,
    note: q.description,
    status: q.score === "" ? ("unmarked" as const) : q.score === "1" ? ("right" as const) : ("wrong" as const),
  }));
  const total = Number(result.totalScore) || 0;
  const passed = total > 0 && Number(result.gotScore || 0) / total >= 0.7;

  return (
    <div className="mx-auto max-w-3xl py-6">
      {passed && <Celebrate />}
      <MarkedPaper
        title={test?.title ?? "Your paper"}
        summary={total ? (passed ? "Passed. The pass mark is 70 percent." : "The pass mark is 70 percent.") : undefined}
        rows={rows}
      >
        <Link href={`/dashboard/test-environment/${id}`} className="btn-form">Sit it again</Link>
        <Link href="/dashboard/test" className="btn-line">Back to tests</Link>
      </MarkedPaper>
    </div>
  );
}
