import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import OpenPapers from "@/components/site/OpenPapers";
import SampleSitting from "@/components/exam/SampleSitting";

export const revalidate = 300;

const STEPS = [
  { name: "Set it", text: "A teacher writes the questions, marks the right option for each, sets the minutes and publishes." },
  { name: "Sit it", text: "A student works against the clock, jumps between questions and hands in. Time up hands it in for them." },
  { name: "Get it back", text: "The paper returns marked: the score, every answer checked and the right one shown." },
];

const VIEWS = [
  { href: "/demo/student", title: "Studying", text: "Sit a paper, keep your history and go back over the answers.", action: "Open the student demo" },
  { href: "/demo/teacher", title: "Teaching", text: "Write a paper of your own, preview it and then sit it.", action: "Open the teacher demo" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-desk">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.05fr] [&>*]:min-w-0">
            <div className="lg:pt-10">
              <h1 className="display text-5xl leading-[0.95] text-ink text-balance sm:text-7xl">
                Sit the paper before the day it counts.
              </h1>
              <p className="mt-5 max-w-md text-lg text-ink/80">
                Timed mock tests with an answer sheet, a running clock and a marked result.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/demo" className="btn-form">Open the demo</Link>
                <Link href="/sign-up" prefetch={false} className="btn-line">Create an account</Link>
              </div>
              <p className="mt-6 text-sm font-semibold text-form-dark">
                The paper here is real. Mark an answer and the clock starts.
              </p>
            </div>
            <SampleSitting waitForFirstAnswer />
          </div>
        </section>

        <section aria-labelledby="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 id="how" className="display text-4xl text-ink sm:text-5xl">How a paper runs</h2>
          <ol className="mt-8 grid border-t-2 border-ink md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.name} className="border-b border-form-line py-6 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                <span className="bubble bubble-filled">{i + 1}</span>
                <h3 className="display mt-4 text-2xl text-ink">{s.name}</h3>
                <p className="mt-2 text-ink/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <OpenPapers />

        <section aria-label="Demo" className="bg-desk">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
            {VIEWS.map((v) => (
              <article key={v.href} className="sheet flex flex-col items-start p-6 pl-12 text-ink">
                <h2 className="display text-4xl">{v.title}</h2>
                <p className="mt-2 flex-1 text-ink/80">{v.text}</p>
                <Link href={v.href} className="btn-line mt-5">{v.action}</Link>
              </article>
            ))}
            <p className="text-sm text-ink/70 md:col-span-2">The demos need no account and keep their data in this browser.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
