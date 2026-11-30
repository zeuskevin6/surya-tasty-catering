import { siteConfig } from "../config/siteConfig.js";

const FOOTER_LINKS = [
  { label: "Specialties", href: "#specialties" },
  { label: "Full Menu", href: "#menu" },
  { label: "Our Events", href: "#events" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-brand-dark ring-1 ring-gold/60">
                {siteConfig.shortBrand}
              </span>
              <span className="font-display text-lg font-bold">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75">
              A full-service South Indian wedding &amp; event caterer, crafting
              authentic feasts with custom menu options available on request.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-ivory/80 transition-colors hover:text-gold-soft"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-ivory/15 pt-6 text-sm text-ivory/70">
          © {new Date().getFullYear()} {siteConfig.brandName} (
          {siteConfig.shortBrand}). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
