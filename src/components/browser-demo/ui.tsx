import Link from "next/link";

export const btn = "btn-form";
export const btnOutline = "btn-line";
export const card = "border border-[#d9dfea] bg-white p-5 sm:p-6";

export function Missing({ what, href }: { what: string; href: string }) {
  return (
    <section className={card}>
      <h1 className="display text-3xl">That {what} is not in this browser</h1>
      <p className="mt-2 text-gray-700">Demo data is saved per browser and may have been cleared.</p>
      <Link href={href} className={`${btn} mt-5`}>Go back</Link>
    </section>
  );
}
