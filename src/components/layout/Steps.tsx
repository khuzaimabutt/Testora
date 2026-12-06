// Three-step story on a dark, curved full-bleed band. Previews are small illustrations.
const STEPS = [
  {
    n: "01",
    title: "Create",
    text: "Teachers write multiple-choice questions, set the time limit and publish the test.",
    preview: (
      <div className="space-y-2">
        <div className="rounded-lg bg-white/10 px-3 py-2 text-sm text-gray-100">Question text</div>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-200">
          <span className="rounded-md border border-white/20 px-2 py-1">A. Option</span>
          <span className="rounded-md border border-white bg-white/15 px-2 py-1">B. Option</span>
        </div>
        <p className="text-xs font-semibold text-gray-300">Time limit: 30:00</p>
      </div>
    ),
  },
  {
    n: "02",
    title: "Take",
    text: "Students start the clock, answer one question at a time and finish for an instant score.",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-200">
          <span>Question 4 of 10</span>
          <span className="rounded-full bg-white px-2 py-0.5 text-gray-900">12:40</span>
        </div>
        <div className="h-2 rounded-full bg-white/20">
          <div className="h-full w-2/5 rounded-full bg-white" />
        </div>
        <p className="text-sm text-gray-100">Pick an answer, move on, go back.</p>
      </div>
    ),
  },
  {
    n: "03",
    title: "Review",
    text: "Every answer is shown with the correct option and an explanation, so mistakes become practice.",
    preview: (
      <ul className="space-y-1.5 text-sm text-gray-100">
        <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-green-400" /> 1. Correct</li>
        <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /> 2. Correct answer shown</li>
        <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-green-400" /> 3. Correct</li>
      </ul>
    ),
  },
];

export default function Steps() {
  return (
    <div className="rounded-[2rem] bg-gray-900 px-5 py-14 text-white sm:rounded-[4rem] sm:px-12 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-300">How it works</p>
        <h2 className="mt-3 max-w-2xl font-heading text-4xl font-extrabold leading-tight sm:text-6xl">
          Create. Take. Review.
        </h2>
        <ol className="mt-12 grid gap-5 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="group rounded-3xl border border-white/15 bg-white/5 p-6 transition-colors duration-200 hover:border-white/50 hover:bg-white/10 sm:p-8"
            >
              <span className="block font-heading text-7xl font-extrabold leading-none text-white/90 sm:text-8xl" aria-hidden="true">
                {s.n}
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-gray-200">{s.text}</p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4 motion-safe:transition-transform duration-200 motion-safe:group-hover:-translate-y-1" aria-hidden="true">
                {s.preview}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
