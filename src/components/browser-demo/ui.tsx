import Link from "next/link";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900";

export const btn = `inline-flex items-center justify-center rounded-xl border-2 border-gray-900 bg-gray-900 px-5 py-2.5 font-semibold text-white hover:bg-black ${focus}`;
export const btnOutline = `inline-flex items-center justify-center rounded-xl border-2 border-gray-900 bg-white px-5 py-2.5 font-semibold text-gray-900 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400 ${focus}`;
export const card = "rounded-2xl border bg-white p-5 shadow-sm sm:p-6";

export function Missing({ what, href }: { what: string; href: string }) {
  return (
    <section className={card}>
      <h1 className="font-heading text-2xl font-bold">That {what} is not in this browser</h1>
      <p className="mt-2 text-gray-700">Demo data is saved per browser and may have been cleared.</p>
      <Link href={href} className={`${btn} mt-5`}>Go back</Link>
    </section>
  );
}
