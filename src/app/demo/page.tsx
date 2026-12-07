import Link from "next/link";

const VIEWS = [
  { href: "/demo/student", title: "Studying", text: "Sit a sample paper against the clock, get it back marked and keep a history.", action: "Open the student view" },
  { href: "/demo/teacher", title: "Teaching", text: "Write a paper of your own, preview it with the answers, then sit it.", action: "Open the teacher view" },
];

export default function DemoPage() {
  return (
    <>
      <div>
        <h1 className="display text-4xl text-ink sm:text-5xl">Try it without an account</h1>
        <p className="mt-2 max-w-xl text-ink/80">
          Everything here stays in this browser. Card payments and AI features belong to signed-in accounts and are not
          part of the demo.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {VIEWS.map((v) => (
          <article key={v.href} className="sheet flex flex-col items-start p-6 pl-12 text-ink">
            <h2 className="display text-3xl">{v.title}</h2>
            <p className="mt-2 flex-1 text-ink/80">{v.text}</p>
            <Link href={v.href} className="btn-line mt-5">{v.action}</Link>
          </article>
        ))}
      </div>
    </>
  );
}
