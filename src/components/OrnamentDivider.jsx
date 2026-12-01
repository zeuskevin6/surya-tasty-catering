export default function OrnamentDivider({ tone = "light", className = "" }) {
  const line = tone === "dark" ? "via-gold/50" : "via-gold/70";
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px w-14 bg-gradient-to-r from-transparent ${line} to-transparent`}
      />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold shadow-[0_0_12px_rgba(216,180,92,0.6)]" />
      <span
        className={`h-px w-14 bg-gradient-to-r from-transparent ${line} to-transparent`}
      />
    </div>
  );
}
