import Link from "next/link";
import { card } from "@/components/browser-demo/ui";

const VIEWS = [
  { href: "/demo/student", title: "Student view", text: "Pick a sample test, take it against the clock, see your score, review answers and check your history." },
  { href: "/demo/teacher", title: "Teacher view", text: "Create a multiple-choice test, preview it with answers, then take it." },
];

export default function DemoPage() {
  return (
    <>
      <div>
        <h1 className="font-heading text-3xl font-bold">Try Testora without an account</h1>
        <p className="mt-2 text-gray-700">
          Everything here stays in this browser. The demo does not connect to the account system or its database, and
          AI features and payments are not part of it.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {VIEWS.map((v) => (
          <Link key={v.href} href={v.href} className={`${card} block hover:border-gray-900`}>
            <h2 className="font-heading text-xl font-bold">{v.title}</h2>
            <p className="mt-2 text-gray-700">{v.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
