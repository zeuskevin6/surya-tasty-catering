import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MessageCircle, Trash2, X } from "lucide-react";
import { useMenuSelection } from "../context/MenuSelectionContext.jsx";
import {
  buildMenuText,
  buildWhatsAppLink,
  getEventTypes,
} from "../lib/whatsapp.js";

const EASE = [0.22, 1, 0.36, 1];

const inputClass =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-ink transition-colors focus:border-brand";

export default function QuoteDrawer({ open, onClose }) {
  const {
    groupedItems,
    totalCount,
    eventDetails,
    setEventDetails,
    removeDish,
    clearAll,
  } = useMenuSelection();
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  const update = (field) => (e) =>
    setEventDetails((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSend = () => {
    const link = buildWhatsAppLink({ eventDetails, groupedItems, totalCount });
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    const text = buildMenuText({ eventDetails, groupedItems, totalCount });
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60]"
          role="dialog"
          aria-modal="true"
          aria-label="My Event Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />

          <motion.div
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: EASE }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="font-display text-xl font-bold text-brand">
                  My Event Menu
                </h2>
                <p className="text-sm text-slate">
                  {totalCount} {totalCount === 1 ? "dish" : "dishes"} selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-slate transition-colors hover:text-brand"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {totalCount === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                  <p className="font-display text-lg text-brand">
                    Your menu is empty
                  </p>
                  <p className="mt-2 text-sm text-slate">
                    Add a few dishes from the full menu to get started.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate">
                      Selected dishes
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirmClear) {
                          clearAll();
                          setConfirmClear(false);
                        } else {
                          setConfirmClear(true);
                        }
                      }}
                      className={`inline-flex items-center gap-1 text-sm font-semibold hover:underline ${
                        confirmClear ? "text-red-600" : "text-brand"
                      }`}
                    >
                      <Trash2 className="h-4 w-4" />
                      {confirmClear ? "Confirm clear?" : "Clear All"}
                    </button>
                  </div>

                  {groupedItems.map((group) => (
                    <div key={group.category} className="mb-5">
                      <h4 className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">
                        {group.category}
                      </h4>
                      <ul className="divide-y divide-border">
                        {group.items.map((dish) => (
                          <li
                            key={dish.id}
                            className="flex items-center justify-between gap-3 py-2.5"
                          >
                            <span className="min-w-0 text-[15px] leading-snug text-ink">
                              {dish.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeDish(dish.id)}
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate transition-colors hover:bg-brand/5 hover:text-brand"
                              aria-label={`Remove ${dish.name}`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </>
              )}

              <div className="mt-2 border-t border-border pt-5">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate">
                  Event details
                </h3>
                <div className="space-y-4">
                  <label className="block" htmlFor="stc-name">
                    <span className="mb-1.5 block text-sm font-semibold text-ink">
                      Customer name
                    </span>
                    <input
                      id="stc-name"
                      name="customer-name"
                      autoComplete="name"
                      value={eventDetails.name}
                      onChange={update("name")}
                      placeholder="e.g. Priya Raman"
                      className={inputClass}
                    />
                  </label>

                  <label className="block" htmlFor="stc-event-type">
                    <span className="mb-1.5 block text-sm font-semibold text-ink">
                      Event type
                    </span>
                    <select
                      id="stc-event-type"
                      name="event-type"
                      autoComplete="off"
                      value={eventDetails.eventType}
                      onChange={update("eventType")}
                      className={inputClass}
                    >
                      {getEventTypes().map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block" htmlFor="stc-event-date">
                      <span className="mb-1.5 block text-sm font-semibold text-ink">
                        Event date
                      </span>
                      <input
                        id="stc-event-date"
                        name="event-date"
                        type="date"
                        autoComplete="off"
                        value={eventDetails.eventDate}
                        onChange={update("eventDate")}
                        className={inputClass}
                      />
                    </label>

                    <label className="block" htmlFor="stc-guest-count">
                      <span className="mb-1.5 block text-sm font-semibold text-ink">
                        Guest count
                      </span>
                      <input
                        id="stc-guest-count"
                        name="guest-count"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        autoComplete="off"
                        value={eventDetails.guestCount}
                        onChange={update("guestCount")}
                        placeholder="e.g. 250"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="block" htmlFor="stc-location">
                    <span className="mb-1.5 block text-sm font-semibold text-ink">
                      Event location
                    </span>
                    <input
                      id="stc-location"
                      name="event-location"
                      autoComplete="off"
                      value={eventDetails.location}
                      onChange={update("location")}
                      placeholder="e.g. Chennai"
                      className={inputClass}
                    />
                  </label>

                  <label className="block" htmlFor="stc-custom-requests">
                    <span className="mb-1.5 block text-sm font-semibold text-ink">
                      Special / custom dish requests
                      <span className="font-normal text-slate"> (optional)</span>
                    </span>
                    <textarea
                      id="stc-custom-requests"
                      name="custom-requests"
                      autoComplete="off"
                      spellCheck={false}
                      value={eventDetails.customRequests}
                      onChange={update("customRequests")}
                      rows={3}
                      placeholder="Any dishes you'd like us to prepare?"
                      className={`${inputClass} resize-none`}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div
              className="border-t border-border px-5 pt-4"
              style={{
                paddingBottom: "calc(1rem + env(safe-area-inset-bottom))",
              }}
            >
              <button
                type="button"
                onClick={handleSend}
                disabled={totalCount === 0}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-bold text-ivory transition hover:bg-brand-dark active:scale-[0.98] disabled:opacity-50"
              >
                <MessageCircle className="h-4 w-4" />
                Send Menu Inquiry via WhatsApp
              </button>
              <button
                type="button"
                onClick={handleCopy}
                disabled={totalCount === 0}
                className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-brand/25 text-sm font-bold text-brand transition hover:bg-brand/5 active:scale-[0.98] disabled:opacity-50"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied!" : "Copy Menu Text"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
