export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`display inline-flex items-center gap-2 text-2xl text-ink ${className}`}>
      {/* A pencil-filled answer bubble */}
      <span className="h-5 w-5 rounded-full border-[3px] border-form bg-graphite" aria-hidden="true" />
      Testora
    </span>
  );
}
