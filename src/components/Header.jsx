import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig, telPrimary } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";

const NAV_LINKS = [
  { label: "Specialties", href: "#specialties" },
  { label: "Full Menu", href: "#menu" },
  { label: "Our Events", href: "#events" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ onOpenDrawer, count }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#home" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-gold ring-1 ring-gold/50">
            {siteConfig.shortBrand}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold text-brand sm:text-lg">
              {siteConfig.brandName}
            </span>
            <span className="block truncate text-[10px] uppercase tracking-[0.22em] text-slate">
              South Indian Caterer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-semibold text-slate transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:text-brand hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-3.5 text-sm font-bold text-brand-dark transition hover:bg-gold-soft active:scale-[0.98] sm:px-4"
          >
            <span className="hidden sm:inline">My Event Menu</span>
            <span className="sm:hidden">Menu</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] tabular-nums text-ivory">
              {count}
            </span>
          </button>

          <a
            href={telPrimary}
            className="hidden h-11 items-center gap-2 rounded-full border border-brand/25 px-4 text-sm font-bold text-brand transition hover:bg-brand/5 active:scale-[0.98] sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="hidden h-11 items-center gap-2 rounded-full border border-[#25D366]/40 px-4 text-sm font-bold text-[#128C4A] transition hover:bg-[#25D366]/10 active:scale-[0.98] lg:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-brand lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border bg-ivory px-4 py-3 lg:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-ink hover:bg-brand/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href={telPrimary}
              className="mt-2 inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-brand"
            >
              <Phone className="h-4 w-4" />
              Call {siteConfig.primaryPhone}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-[#128C4A]"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
