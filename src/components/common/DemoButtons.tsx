import Link from "next/link";
import { Button } from "@/components/ui/button";

// One-click entry to the browser-only demo mode. No account, no database.
export default function DemoButtons({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const roles = [
    { href: "/demo/teacher", label: "Demo as Teacher" },
    { href: "/demo/student", label: "Demo as Student" },
  ];
  const outline = dark
    ? "border-2 border-white bg-transparent text-white hover:bg-white hover:text-gray-900"
    : "border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white";

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
        {roles.map((r) => (
          <Button key={r.href} asChild variant="outline" className={outline}>
            <Link href={r.href}>{r.label}</Link>
          </Button>
        ))}
      </div>
      <p className={`text-xs font-medium ${dark ? "text-gray-300" : "text-gray-600"}`}>
        Demo mode: sample data, saved in this browser. No account needed.
      </p>
    </div>
  );
}
