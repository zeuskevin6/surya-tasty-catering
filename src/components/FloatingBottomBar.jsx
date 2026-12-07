import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useMenuSelection } from "../context/MenuSelectionContext.jsx";

export default function FloatingBottomBar({ onOpenDrawer }) {
  const { totalCount } = useMenuSelection();

  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 hidden px-4 pt-2 lg:block sm:px-6"
          style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl bg-brand px-4 py-3 shadow-2xl ring-1 ring-gold/40 sm:px-5">
            <div>
              <p className="text-sm font-bold text-ivory">
                {totalCount} {totalCount === 1 ? "dish" : "dishes"} selected
              </p>
              <p className="text-xs text-ivory/70">Ready to send your menu?</p>
            </div>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-gold px-4 text-sm font-bold text-brand-dark transition-colors hover:bg-gold-soft"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Review &amp; Send on WhatsApp</span>
              <span className="sm:hidden">Review &amp; Send</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
