import Link from "next/link";
import Wordmark from "@/components/layout/Wordmark";

const LINKS = [
  { label: "Sample paper", href: "/sample-test" },
  { label: "Demo", href: "/demo" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  return (
    <header className="border-b-2 border-ink bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Testora home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full gap-5 text-sm font-semibold text-ink sm:order-2 sm:w-auto">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="py-1 underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        {/* No pre-loading: the sign-in service answers a background request with an error. */}
        <Link href="/sign-in" prefetch={false} className="btn-line order-2 min-h-10 sm:order-3">
          Sign in
        </Link>
      </div>
    </header>
  );
}
