import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
        <p className="max-w-md text-sm text-white/75">
          Testora is a portal for timed mock tests, for teachers and students in Pakistan and beyond.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm font-semibold">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/sign-in" prefetch={false} className="hover:underline">Sign in</Link>
          <Link href="/sign-up" prefetch={false} className="hover:underline">Create an account</Link>
        </nav>
      </div>
    </footer>
  );
}
