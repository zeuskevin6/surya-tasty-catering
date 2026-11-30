import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  mailtoEmail,
  siteConfig,
  telPrimary,
  telSecondary,
} from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import Reveal from "./Reveal.jsx";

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
    value: siteConfig.email,
    href: mailtoEmail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            Get in touch
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand sm:text-4xl">
            Plan Your Celebration
          </h2>
          <p className="mt-4 text-slate">
            Reach out directly to discuss your event, menu and custom
            requirements.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={i * 0.06}>
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="flex h-full items-center gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate">
                      {card.label}
                    </span>
                    <span className="mt-0.5 block break-all font-bold text-brand">
                      {card.value}
                    </span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
