import { Clock, ListChecks, LayoutDashboard, Gauge } from "lucide-react";

// Real features of the app, stated plainly. No counts, logos or testimonials.
const ITEMS = [
  { icon: Clock, label: "Timed exams", detail: "A countdown, a progress bar and a warning when time is nearly up." },
  { icon: Gauge, label: "Instant score", detail: "A score as soon as you finish, or when the clock reaches zero." },
  { icon: ListChecks, label: "Answer review", detail: "See your answer, the correct one and an explanation for each question." },
  { icon: LayoutDashboard, label: "Teacher and student views", detail: "Create and publish as a teacher, take and review as a student." },
];

export default function TrustRow() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-widest text-gray-700">What you get</p>
      <h2 className="mt-3 max-w-2xl font-heading text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
        The parts of a real exam, nothing extra.
      </h2>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, label, detail }) => (
          <li
            key={label}
            className="rounded-3xl border-2 border-gray-900 bg-white p-6 transition-shadow duration-200 hover:shadow-[6px_6px_0_0_#111827] motion-safe:transition-transform motion-safe:hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-900 text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 font-heading text-xl font-bold text-gray-900">{label}</p>
            <p className="mt-2 text-gray-700">{detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 rounded-2xl bg-gray-100 px-5 py-4 text-sm text-gray-800">
        Also in the full app after you sign up: AI-assisted question drafting and payments in Stripe test mode. Neither
        is part of the sample test or the browser demo.
      </p>
    </div>
  );
}
