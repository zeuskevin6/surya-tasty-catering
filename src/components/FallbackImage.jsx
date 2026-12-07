import { useState } from "react";

const WEBP_PATTERN = /\.(jpe?g|png)$/i;

export default function FallbackImage({
  src,
  alt = "",
  label = "Surya Tasty Catering",
  className = "",
  width,
  height,
  ...rest
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || label}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand via-brand to-brand-dark ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative flex flex-col items-center px-6 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-brand-dark/40 text-gold">
            <span className="font-display text-lg font-semibold tracking-widest">
              STC
            </span>
          </div>
          <p className="font-display text-lg text-ivory">{label}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-gold/80">
            Photo coming soon
          </p>
        </div>
      </div>
    );
  }

  const webp = WEBP_PATTERN.test(src) ? src.replace(WEBP_PATTERN, ".webp") : null;

  return (
    <picture className="img-frame">
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={src}
        alt={alt || label}
        width={width}
        height={height}
        onError={() => setFailed(true)}
        className={className}
        {...rest}
      />
    </picture>
  );
}
