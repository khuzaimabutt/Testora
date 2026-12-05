import { Button } from "@/components/ui/button";
import { getDemoIds } from "@/lib/demo-config";

// Plain anchors on purpose: next/link would prefetch the API route and mint
// sign-in tokens nobody uses. While a role has no demo account configured
// (env id empty) its button is replaced by a clear unavailable state.
export default function DemoButtons({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const ids = getDemoIds();
  const roles = [
    { key: "teacher", label: "Try as Teacher", id: ids.teacher },
    { key: "student", label: "Try as Student", id: ids.student },
  ];
  const live = roles.filter((r) => r.id);
  const outline = dark
    ? "border-2 border-white bg-transparent text-white hover:bg-white hover:text-gray-900"
    : "border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white";

  if (live.length === 0) {
    return (
      <p
        role="status"
        className={`rounded-xl border-2 px-4 py-2 text-sm font-semibold ${
          dark ? "border-white text-white" : "border-gray-400 bg-gray-100 text-gray-800"
        } ${className}`}
      >
        Demo temporarily unavailable
      </p>
    );
  }
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {roles.map((r) =>
        r.id ? (
          <Button key={r.key} asChild variant="outline" className={outline}>
            <a href={`/api/demo/${r.key}`}>{r.label}</a>
          </Button>
        ) : (
          <span
            key={r.key}
            role="status"
            className={`inline-flex h-10 items-center rounded-md border-2 px-4 text-sm font-semibold ${
              dark ? "border-white text-white" : "border-gray-400 bg-gray-100 text-gray-800"
            }`}
          >
            {r.label.replace("Try as ", "")} demo temporarily unavailable
          </span>
        )
      )}
    </div>
  );
}
