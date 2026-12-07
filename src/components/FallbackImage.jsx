import { useState } from "react";

const JPEG_PATTERN = /\.(jpe?g)$/i;

export default function FallbackImage({
  src,
  alt = "",
  label = "Surya Tasty Catering",
  className = "",
  width,
  height,
  sizes,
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

  const isJpeg = JPEG_PATTERN.test(src);
  const base = isJpeg ? src.replace(JPEG_PATTERN, "") : null;
  // A small WebP sibling keeps phones on a 600px download; the full-size
  // WebP covers desktop, and the JPEG stays as the universal fallback.
  const srcSet = base
    ? `${base}-600.webp 600w${width ? `, ${base}.webp ${width}w` : ""}`
    : undefined;

  return (
    <picture className="img-frame">
      {srcSet && <source srcSet={srcSet} sizes={sizes} type="image/webp" />}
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
