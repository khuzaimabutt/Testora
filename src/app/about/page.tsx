import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "About | Testora",
  description: "What Testora is and what each kind of account can do.",
};

const ROLES = [
  {
    who: "Teachers",
    can: [
      "Write multiple-choice and written questions",
      "Mark the right option so papers are scored straight away",
      "Set the minutes allowed and a price, or make it free",
      "Publish and unpublish their own tests",
    ],
  },
  {
    who: "Students",
    can: [
      "Buy a test with a card in Stripe test mode, or take a free one",
      "Sit it against the clock",
      "Get the paper back with every answer checked",
      "Keep a record of past scores",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-desk px-4 py-10 sm:py-16">
        <div className="sheet mx-auto max-w-3xl p-6 pl-12 text-ink sm:p-10 sm:pl-14">
          <h1 className="display text-5xl">About Testora</h1>
          <p className="mt-4 text-lg text-ink/80">
            Testora is a portal for timed mock tests. Teachers set papers and students practise on them under exam
            conditions. It is a working demonstration: payments run in Stripe test mode, so no real money moves.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {ROLES.map((r) => (
              <section key={r.who}>
                <h2 className="display border-b-2 border-ink pb-1 text-2xl">{r.who}</h2>
                <ul className="mt-3 space-y-3">
                  {r.can.map((c) => (
                    <li key={c} className="flex gap-3">
                      <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-graphite" aria-hidden />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/sample-test" className="btn-form">Sit the sample paper</Link>
            <Link href="/demo" className="btn-line">Open the demo</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
