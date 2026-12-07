import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { telPrimary } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import { useMenuSelection } from "../context/MenuSelectionContext.jsx";

/**
 * Persistent phone-sized action rail: call, WhatsApp, menu.
 * Hidden from lg up, where the header already carries all three actions.
 */
export default function MobileDock({ onOpenDrawer }) {
  const { totalCount } = useMenuSelection();
  const hasDishes = totalCount > 0;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-brand-dark/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3">
        <a
          href={telPrimary}
          className="flex h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ivory/70 transition-colors active:bg-white/5"
        >
          <Phone className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[58px] flex-col items-center justify-center gap-1 border-x border-gold/15 text-[10px] font-bold uppercase tracking-[0.14em] text-ivory/70 transition-colors active:bg-white/5"
        >
          <MessageCircle className="h-[18px] w-[18px] text-[#4ade80]" aria-hidden="true" />
          WhatsApp
        </a>
        {hasDishes ? (
          <button
            type="button"
            onClick={onOpenDrawer}
            className="flex h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark transition-colors active:bg-gold-soft bg-gold"
          >
            <span className="relative">
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-dark px-1 text-[9px] tabular-nums text-ivory">
                {totalCount}
              </span>
            </span>
            My menu
          </button>
        ) : (
          <a
            href="#menu"
            className="flex h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ivory/70 transition-colors active:bg-white/5"
          >
            <ShoppingBag className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
            Menu
          </a>
        )}
      </div>
    </nav>
  );
}
