import { CheckCircle2 } from "lucide-react";

export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-heading text-xl font-extrabold text-gray-900 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-white">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
      </span>
      Testora
    </span>
  );
}
