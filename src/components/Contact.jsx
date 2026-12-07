import { Mail, MapPin, MessageCircle, Phone, UtensilsCrossed } from "lucide-react";
import {
  addressLines,
  mailtoEmail,
  siteConfig,
  telPrimary,
} from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Call us",
    value: siteConfig.primaryPhone,
    href: telPrimary,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.whatsappDisplay,
    href: whatsappLink(),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    // Zero-width space after "@" gives the browser a natural break point in
    // narrow cards instead of splitting the domain mid-word.
    value: siteConfig.email.replace("@", "@\u200B"),
    href: mailtoEmail,
  },
  {
    icon: MapPin,
    label: "Kitchen & office",
    value: addressLines.join(", "),
    href: siteConfig.mapsUrl,
    external: true,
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

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            tone="dark"
            kicker="Get in touch"
            title="Plan Your Celebration"
            description="Reach out directly to discuss your event, menu and custom requirements."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={i * 0.06}>
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="flex h-full items-start gap-4 rounded-2xl border border-gold/15 bg-white/5 p-4 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-white/10 sm:items-center sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-brand-dark sm:h-12 sm:w-12">
                    <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-soft/80 sm:text-[11px]">
                      {card.label}
                    </span>
                    <span
                      className="mt-1 block break-words text-[13px] font-bold leading-snug text-ivory sm:text-sm"
                    >
                      {card.value}
                    </span>
                    {card.href === siteConfig.mapsUrl && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-soft">
                        Get directions
                      </span>
                    )}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-12 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              Build Your Event Menu
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message Us on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
