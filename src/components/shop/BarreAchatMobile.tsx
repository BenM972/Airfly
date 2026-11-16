"use client";

import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  /** Zone du bouton d'achat principal : la barre s'affiche quand elle sort de l'ecran. */
  cible: RefObject<HTMLElement | null>;
  prix: string | null;
  libelle: string;
  desactive: boolean;
  onAchat: () => void;
  lienWhatsApp: string;
};

/**
 * Barre d'achat collante des fiches produit, sur mobile.
 *
 * Sur telephone, le bouton d'achat est sous la galerie, puis disparait des
 * qu'on lit la description : le visiteur devait remonter pour acheter (audit
 * du 12/11/2026). La barre garde prix, achat et WhatsApp a portee de pouce, et
 * s'efface quand le bouton principal est visible pour ne pas le doubler.
 */
export default function BarreAchatMobile({ cible, prix, libelle, desactive, onAchat, lienWhatsApp }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cible.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entree]) => setVisible(!entree.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [cible]);

  // La classe sur <html> remonte l'assistant flottant et reserve la place en
  // bas de page (globals.css) ; elle n'agit que sous 768 px.
  useEffect(() => {
    document.documentElement.classList.toggle("barre-achat-visible", visible);
    return () => document.documentElement.classList.remove("barre-achat-visible");
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="h-[4.5rem] px-4 flex items-center gap-3">
            {prix && (
              <span className="text-xl text-gray-900 whitespace-nowrap" style={{ fontFamily: "var(--font-cormorant)" }}>
                {prix}
              </span>
            )}
            <button
              onClick={onAchat}
              disabled={desactive}
              className="flex-1 h-11 bg-gray-900 text-white uppercase tracking-widest text-xs active:bg-[#FF0080] transition-colors duration-200 disabled:opacity-40"
              style={{ fontFamily: "Mirloanne, serif" }}
            >
              {libelle}
            </button>
            <a
              href={lienWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Poser une question sur WhatsApp"
              className="w-11 h-11 shrink-0 flex items-center justify-center border border-gray-900 text-gray-900"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
              </svg>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
