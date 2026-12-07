import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs";
import Checkout from "@/components/common/Checkout";
import stripeapi from "@/actions/stripe";
import { getSpecificTest, getUserById } from "@/lib/queries";
import { getViewer, hasPaid } from "@/lib/guard";
import { db } from "@/lib/db";
import { isDemoUser } from "@/lib/demo";
import { Test } from "@/types/types";

export default async function CheckoutPage({ params }: { params: { id: string } }) {
  const viewer = await getViewer();
  const user = await currentUser();
  const test = await getSpecificTest(Number(params.id) || 0);
  if (!user || viewer.role !== "student" || !test?.published) redirect("/dashboard/test");
  if (await hasPaid(viewer.id, test.id)) redirect("/dashboard/test-environment");

  if (test.price === 0) {
    await db.payment.create({ data: { userId: viewer.id, testId: test.id, amount: 0, status: "completed" } });
    redirect("/dashboard/test-environment");
  }

  const profile = await getUserById(viewer.id);
  const clientSecret = (await stripeapi(test.price, "usd", test.title, profile?.name ?? "", profile?.location ?? "", {
    testId: String(test.id),
    userId: viewer.id,
  })) as never;

  // The checkout form gets the title and price only, never the questions.
  const details = { ...test, questions: [] };
  return <Checkout clientSecret={clientSecret} testDetails={details as unknown as Test} showTestCard={true} />;
}
