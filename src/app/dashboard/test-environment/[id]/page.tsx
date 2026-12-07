import { redirect } from "next/navigation";
import { getSpecificTest } from "@/lib/queries";
import { canSitTest } from "@/lib/access";
import { getViewer, hasPaid } from "@/lib/guard";
import TestPage from "@/components/layout/TestPage";

export default async function AttemptTestPage({ params }: { params: { id: string } }) {
  const viewer = await getViewer();
  const test = await getSpecificTest(Number(params.id) || 0);
  if (!test || !canSitTest(viewer, test, await hasPaid(viewer.id, test.id))) redirect("/dashboard/test");

  // Only what is needed to answer goes to the browser.
  const items = [...test.questions]
    .sort((a, b) => a.id - b.id)
    .map((q) => ({ id: q.id, text: q.question, options: q.type === "True/False" ? ["True", "False"] : q.options }));

  return <TestPage testId={test.id} title={test.title} seconds={test.duration * 60} items={items} />;
}
