import Link from "next/link";

export default function About() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-gray-700">About Testora</p>
        <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
          Practice works best <span className="text-primary">under the clock.</span>
        </h2>
        <p className="mt-5 text-lg text-gray-800">
          Testora is a small project for timed multiple-choice practice. Teachers create tests, students sit them with a
          countdown, and the result screen explains every answer.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/demo"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-gray-900 px-6 font-semibold text-white hover:bg-black"
          >
            Open demo mode
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-gray-900 px-6 font-semibold text-gray-900 hover:bg-gray-900 hover:text-white"
          >
            Create an account
          </Link>
        </div>
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-red-100 via-orange-50 to-violet-100 p-8 sm:rounded-[3rem] sm:p-12">
        <p className="font-heading text-6xl font-extrabold leading-none text-gray-900 sm:text-8xl">Time.</p>
        <p className="font-heading text-6xl font-extrabold leading-none text-gray-900 sm:text-8xl">Score.</p>
        <p className="font-heading text-6xl font-extrabold leading-none text-primary sm:text-8xl">Learn.</p>
      </div>
    </div>
  );
}
