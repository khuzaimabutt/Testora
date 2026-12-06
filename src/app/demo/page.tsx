import Link from "next/link";
import { card } from "@/components/browser-demo/ui";

const VIEWS = [
  { n: "01", href: "/demo/student", title: "Student view", text: "Pick a sample test, take it against the clock, see your score, review answers and check your history." },
  { n: "02", href: "/demo/teacher", title: "Teacher view", text: "Create a multiple-choice test, preview it with answers, then take it." },
];

export default function DemoPage() {
  return (
    <>
      <div>
        <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl">Try Testora without an account</h1>
        <p className="mt-2 text-gray-700">
          Everything here stays in this browser. The demo does not connect to the account system or its database, and
          AI features and payments are not part of it.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {VIEWS.map((v) => (
          <Link key={v.href} href={v.href} className={`${card} block border-2 hover:border-gray-900 motion-safe:transition-transform motion-safe:hover:-translate-y-1`}>
            <p className="font-heading text-6xl font-extrabold leading-none text-gray-300" aria-hidden="true">{v.n}</p>
            <h2 className="mt-3 font-heading text-2xl font-bold">{v.title}</h2>
            <p className="mt-2 text-gray-700">{v.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
