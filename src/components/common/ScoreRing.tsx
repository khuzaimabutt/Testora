// Circular score meter. Pure SVG, no state, safe on server and client.
export default function ScoreRing({
  score,
  total,
  size = 160,
  label,
  tone = "light",
}: {
  score: number;
  total: number;
  size?: number;
  label?: string;
  tone?: "light" | "dark";
}) {
  const stroke = Math.max(8, Math.round(size / 12));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = total > 0 ? Math.min(1, Math.max(0, score / total)) : 0;
  const pct = Math.round(frac * 100);
  const track = tone === "dark" ? "#374151" : "#e5e7eb";
  const arc = frac >= 0.6 ? "#15803d" : frac >= 0.4 ? "#b45309" : "#b91c1c";
  const text = tone === "dark" ? "text-white" : "text-gray-900";
  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `Score ${score} out of ${total}, ${pct} percent`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={arc}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - frac)}
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className={`absolute inset-0 flex flex-col items-center justify-center ${text}`}>
        <span className="font-heading font-extrabold leading-none tabular-nums" style={{ fontSize: size * 0.26 }}>
          {score}/{total}
        </span>
        {size >= 120 && <span className="mt-1 text-xs font-semibold opacity-80">{pct} percent</span>}
      </div>
    </div>
  );
}
