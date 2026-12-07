import { MessageCircle, Mail, Phone, UtensilsCrossed } from "lucide-react";
import {
  mailtoEmail,
  siteConfig,
  telPrimary,
  telSecondary,
} from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Primary Phone",
    value: siteConfig.primaryPhone,
    href: telPrimary,
  },
  {
    icon: Phone,
    label: "Secondary Phone",
    value: siteConfig.secondaryPhone,
    href: telSecondary,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.primaryPhone,
    href: whatsappLink(),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    wrap: true,
    value: siteConfig.email,
    href: mailtoEmail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-brand">
      <span
        className="hairline-gold absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_120%,rgba(216,180,92,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            tone="dark"
            kicker="Get in touch"
            title="Plan Your Celebration"
            description="Reach out directly to discuss your event, menu and custom requirements."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.15fr]">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={i * 0.06}>
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="flex h-full items-center gap-4 rounded-2xl border border-gold/15 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-white/10"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-brand-dark">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-soft/80">
                      {card.label}
                    </span>
                    <span
                      className={`mt-1 block text-[13px] font-bold leading-snug text-ivory ${
                        card.wrap ? "break-all" : "break-words sm:text-sm"
                      }`}
                    >
                      {card.value}
                    </span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Build Your Event Menu
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <MessageCircle className="h-4 w-4" />
              Message Us on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
