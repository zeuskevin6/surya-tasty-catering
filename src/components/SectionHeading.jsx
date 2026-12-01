export default function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {kicker && (
        <span
          className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.26em] ${
            dark ? "text-gold-soft" : "text-gold"
          }`}
        >
          <span
            className={`h-px w-7 bg-gradient-to-r from-transparent to-gold ${
              centered ? "hidden" : "inline-block"
            }`}
            aria-hidden="true"
          />
          {kicker}
        </span>
      )}
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.7rem] ${
          dark ? "text-ivory" : "text-brand"
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-5 block h-px w-16 bg-gradient-to-r from-gold via-gold/70 to-transparent ${
          centered ? "mx-auto" : ""
        }`}
        aria-hidden="true"
      />
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            dark ? "text-ivory/70" : "text-slate"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
