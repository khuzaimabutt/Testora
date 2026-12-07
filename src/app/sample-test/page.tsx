import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SampleSitting from "@/components/exam/SampleSitting";

export const metadata: Metadata = {
  title: "Sample paper | Testora",
  description: "Sit a short timed sample paper and get it back marked. No sign-up needed.",
};

export default function SampleTestPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-desk px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <SampleSitting waitForFirstAnswer />
          <p className="mt-4 text-sm text-ink/70">The clock starts with your first answer. Nothing is saved or sent anywhere.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
