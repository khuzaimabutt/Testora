// Records a purchase only after Stripe itself says the money was taken for this test by this person.
import Stripe from "stripe";
import { db } from "@/lib/db";
import { getViewer, hasPaid } from "@/lib/guard";
import { paymentMatches } from "@/lib/access";

export const stripeSecret = () => process.env.STRIPE_SECRET_KEY ?? process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY;

export async function confirmPurchase(testId: number, intentId: string | undefined): Promise<boolean> {
  const viewer = await getViewer();
  const test = await db.test.findUnique({ where: { id: testId } });
  if (!viewer.id || !test) return false;
  if (await hasPaid(viewer.id, test.id)) return true;

  const key = stripeSecret();
  if (!key || !intentId?.startsWith("pi_")) return false;
  try {
    const intent = await new Stripe(key, { apiVersion: "2023-10-16" }).paymentIntents.retrieve(intentId);
    if (!paymentMatches(intent, { testId: test.id, userId: viewer.id, price: test.price })) return false;
    await db.payment.create({ data: { userId: viewer.id, testId: test.id, amount: test.price, status: "completed" } });
    return true;
  } catch (e) {
    console.error("Could not confirm the payment with Stripe");
    return false;
  }
}
