import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, ShoppingBag, X } from "lucide-react";
import { siteConfig, telPrimary } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";

const NAV_LINKS = [
  { label: "Signature", href: "#signature" },
  { label: "Specialties", href: "#specialties" },
  { label: "Full Menu", href: "#menu" },
  { label: "Our Events", href: "#events" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ onOpenDrawer, count }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...NAV_LINKS.map((link) => link.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-brand/95 text-ivory backdrop-blur-md transition-shadow duration-300 ${
        scrolled
          ? "border-gold/25 shadow-[0_22px_45px_-26px_rgba(0,0,0,0.85)]"
          : "border-gold/10"
      }`}
    >
      <span
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#home" className="flex min-h-11 min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-dark font-display text-sm font-bold text-gold ring-1 ring-gold/50 sm:h-10 sm:w-10">
            {siteConfig.shortBrand}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-bold text-ivory sm:text-lg">
              {siteConfig.brandName}
            </span>
            <span className="hidden truncate text-[10px] uppercase tracking-[0.24em] text-gold/70 sm:block">
              South Indian Caterer
            </span>
          </span>
        </a>

        <nav className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => {
            const active = `#${activeId}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                className={`relative whitespace-nowrap text-sm font-semibold transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:text-ivory hover:after:scale-x-100 ${
                  active
                    ? "text-ivory after:scale-x-100"
                    : "text-ivory/70 after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`Open my event menu, ${count} dishes selected`}
            className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gold px-3 text-sm font-bold text-brand-dark transition hover:bg-gold-soft active:scale-[0.98] sm:px-4"
          >
            <ShoppingBag className="h-4 w-4 sm:hidden" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">My Event Menu</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-dark px-1 text-[11px] tabular-nums text-ivory">
              {count}
            </span>
          </button>

          <a
            href={telPrimary}
            className="hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-ivory/25 px-4 text-sm font-bold text-ivory/85 transition hover:bg-ivory/10 hover:text-ivory active:scale-[0.98] xl:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-ivory/20 px-4 text-sm font-bold text-ivory/85 transition hover:bg-[#25D366]/15 hover:text-ivory active:scale-[0.98] xl:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#4ade80]" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-gold/15 bg-brand-dark px-4 py-3 lg:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-ivory/85 hover:bg-ivory/5 hover:text-ivory"
              >
                {link.label}
              </a>
            ))}
            <a
              href={telPrimary}
              className="mt-2 inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-gold-soft"
            >
              <Phone className="h-4 w-4" />
              Call {siteConfig.primaryPhone}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-[#7ee2a8]"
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
