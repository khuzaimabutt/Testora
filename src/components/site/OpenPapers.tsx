import Link from "next/link";
import { getAllPublishedTests } from "@/lib/queries";

/** Published tests from the database. Shows nothing at all if there are none or it is slow. */
export default async function OpenPapers() {
  let tests: Awaited<ReturnType<typeof getAllPublishedTests>>;
  try {
    tests = await Promise.race([
      getAllPublishedTests(),
      new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 2500)),
    ]);
  } catch {
    return null;
  }
  if (!tests?.length) return null;

  return (
    <section aria-labelledby="open-papers" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
      <h2 id="open-papers" className="display text-4xl text-ink sm:text-5xl">Papers open now</h2>
      <ul className="mt-6 divide-y divide-form-line border-y-2 border-ink bg-white">
        {tests.slice(0, 6).map((t) => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="min-w-0">
              <h3 className="break-words font-semibold text-ink">{t.title}</h3>
              <p className="text-sm text-ink/70">
                {t.user?.name ? `Set by ${t.user.name}. ` : ""}
                {t.duration} minutes. {t.price ? `$${t.price}` : "Free"}.
              </p>
            </div>
            <Link href="/sign-up" prefetch={false} className="btn-line">Sit this paper</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
