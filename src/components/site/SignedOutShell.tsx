import Link from "next/link";
import SiteHeader from "./SiteHeader";

export default function SignedOutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full self-start">
      <SiteHeader />
      <main className="flex min-h-[80vh] flex-col items-center bg-desk px-4 py-8">
        {children}
        <p className="mt-5 max-w-sm text-center text-sm text-ink/80">
          Just looking?{" "}
          <Link href="/demo" className="font-semibold text-form-dark underline underline-offset-4">
            Try the demo without an account
          </Link>
        </p>
      </main>
    </div>
  );
}
