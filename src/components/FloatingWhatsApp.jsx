import { useEffect, useState } from "react";
import { whatsappLink } from "../lib/whatsapp.js";

const whatsappHref = whatsappLink();

/**
 * Glowing WhatsApp launcher. Always on for desktop; on phones it slides in
 * once the hero is behind you and parks 16px above the action dock.
 */
export default function FloatingWhatsApp() {
  const [hiddenOnHero, setHiddenOnHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const mobile = window.matchMedia("(max-width: 1023px)").matches;
      setHiddenOnHero(mobile && window.scrollY < window.innerHeight * 0.6);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp — opens a pre-written message"
      aria-hidden={hiddenOnHero || undefined}
      tabIndex={hiddenOnHero ? -1 : undefined}
      className={`wa-float group fixed right-4 z-50 flex h-16 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-4 text-white transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] active:scale-95 sm:px-5 lg:right-6 lg:bottom-6 lg:h-14 lg:px-5 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] ${
        hiddenOnHero
          ? "pointer-events-none translate-y-4 opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Soft halo that breathes behind the button. */}
      <span className="wa-halo absolute inset-0 rounded-full" aria-hidden="true" />
      {/* Expanding ring, like a radar ping. */}
      <span
        className="wa-pulse absolute inset-0 rounded-full bg-[#25D366]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative h-8 w-8 drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)] lg:h-7 lg:w-7"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="relative hidden whitespace-nowrap text-sm font-bold lg:inline">
        Chat with us
      </span>
    </a>
  );
}
