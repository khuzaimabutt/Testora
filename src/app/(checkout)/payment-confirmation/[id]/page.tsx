import Link from "next/link";
import { confirmPurchase } from "@/lib/purchase";

export default async function PaymentConfirmationPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { payment_intent?: string };
}) {
  const ok = await confirmPurchase(Number(params.id) || 0, searchParams.payment_intent);

  return (
    <main className="flex min-h-screen items-center justify-center bg-desk px-4">
      <section className="sheet w-full max-w-md p-8 pl-12 text-ink">
        <h1 className="display text-4xl">{ok ? "Payment received" : "Payment not confirmed"}</h1>
        <p className="mt-3 text-ink/80">
          {ok
            ? "The test is now in your list, ready to sit."
            : "Stripe has not confirmed a payment for this test, so it was not added. If you were charged, try this page again in a minute."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={ok ? "/dashboard/test-environment" : "/dashboard/test"} className="btn-form">
            {ok ? "Go to my tests" : "Back to tests"}
          </Link>
          <Link href="/dashboard" className="btn-line">Dashboard</Link>
        </div>
      </section>
    </main>
  );
}
