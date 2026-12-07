import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  addressLines,
  mailtoEmail,
  siteConfig,
  telPrimary,
} from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import OrnamentDivider from "./OrnamentDivider.jsx";

const FOOTER_LINKS = [
  { label: "Signature", href: "#signature" },
  { label: "Specialties", href: "#specialties" },
  { label: "Full Menu", href: "#menu" },
  { label: "Our Events", href: "#events" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-deep text-ivory">
      <span
        className="hairline-gold absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-6 lg:pb-14">
        <OrnamentDivider tone="dark" className="mb-12" />

        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-brand-dark ring-1 ring-gold/60">
                {siteConfig.shortBrand}
              </span>
              <span className="font-display text-lg font-bold">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              A full-service South Indian wedding and event caterer, crafting
              authentic feasts with custom menu options available on request.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Explore
            </h2>
            <ul className="mt-3 space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-3 text-sm font-medium text-ivory/70 transition-colors hover:text-gold-soft"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={telPrimary}
                  className="inline-flex min-h-11 items-center gap-2 py-2 text-ivory/70 transition-colors hover:text-gold-soft"
                >
                  <Phone className="h-4 w-4 text-gold/80" />
                  {siteConfig.primaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 py-2 text-ivory/70 transition-colors hover:text-gold-soft"
                >
                  <MessageCircle className="h-4 w-4 text-gold/80" />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={mailtoEmail}
                  className="inline-flex min-h-11 items-start gap-2 break-all py-2 text-ivory/70 transition-colors hover:text-gold-soft"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-start gap-2 py-2 text-ivory/70 transition-colors hover:text-gold-soft"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                  <span>
                    {addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName} (
            {siteConfig.shortBrand}). All rights reserved.
          </p>
          <a href="#home" className="inline-flex min-h-11 items-center py-2 font-semibold text-ivory/60 hover:text-gold-soft">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
