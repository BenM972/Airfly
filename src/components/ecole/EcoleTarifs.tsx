"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionTitle from "../SectionTitle";
import Link from "next/link";
import { disciplines, tarifs, kiteLoyaltyRates, options, type Discipline } from "@/data/tarifs";

/**
 * Les grilles tarifaires sont toutes montees dans le DOM, les inactives
 * masquees par l'attribut `hidden`.
 *
 * Auparavant un `AnimatePresence mode="wait"` ne montait que l'onglet actif.
 * Consequence mesuree le 8 septembre 2026 : hors JSON-LD, le HTML servi ne
 * contenait que les prix du kitesurf. "150" et "90" n'apparaissaient nulle part
 * ailleurs que dans le balisage, et les libelles "Cours trio" et "Initiation
 * wing" pas meme dans le payload RSC. Googlebot execute le JavaScript et
 * finissait par les voir ; les crawlers des moteurs IA, non — pour eux Airfly
 * n'etait qu'une ecole de kitesurf.
 *
 * Le fondu entre onglets est perdu au passage : `display: none` interrompt
 * toute transition. C'est le prix a payer, et il est faible au regard des deux
 * tiers du catalogue rendus visibles.
 */

/** Page dediee de chaque discipline (le tracte n'en a pas). */
const pageDiscipline: Partial<Record<Discipline, string>> = {
  Kitesurf: "/kitesurf-martinique",
  Wingfoil: "/wingfoil-martinique",
  Kitefoil: "/kitefoil-martinique",
};

export default function EcoleTarifs() {
  const [activeTab, setActiveTab] = useState<Discipline>("Kitesurf");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tarifs" className="bg-gray-950 py-24 px-6 md:px-16 scroll-mt-20" ref={ref}>
      <div className="max-w-4xl mx-auto">

        <SectionTitle title="Tarifs" className="mb-12 [&_h2]:text-white [&_span]:text-white" />

        {/* Onglets */}
        <motion.div
          className="grid grid-cols-2 sm:flex sm:justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {disciplines.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`uppercase tracking-widest text-sm px-6 py-2.5 border transition-colors duration-300 ${
                activeTab === tab
                  ? "bg-[#FF0080] border-[#FF0080] text-white"
                  : "border-white/30 text-white/50 hover:border-white/60 hover:text-white"
              }`}
              style={{ fontFamily: "Mirloanne, serif" }}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Grille tarifaire — toutes les disciplines sont dans le DOM */}
        {disciplines.map((discipline) => (
          <div
            key={discipline}
            className="grid gap-4 mb-6"
            hidden={discipline !== activeTab}
            aria-label={`Tarifs ${discipline}`}
          >
            {tarifs[discipline].map((t) => (
              <div
                key={t.label}
                className="bg-gray-900 px-6 py-5 border border-gray-800 hover:border-[#FF0080]/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <p
                        className="text-white uppercase tracking-widest text-sm"
                        style={{ fontFamily: "Mirloanne, serif" }}
                      >
                        {t.label}
                      </p>
                      {t.badge && (
                        <span
                          className="text-[10px] uppercase tracking-widest bg-[#FF0080] text-white px-2 py-0.5"
                          style={{ fontFamily: "Mirloanne, serif" }}
                        >
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className="text-gray-400 text-sm"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {t.detail}
                    </p>
                  </div>
                  <p
                    className={`text-xl font-light whitespace-nowrap ml-6 ${t.price === "Sur demande" ? "text-[#FF0080]/80 text-base italic" : "text-white"}`}
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {t.price}
                  </p>
                </div>
                {t.note && (
                  <p
                    className="mt-3 text-gray-500 text-xs border-t border-gray-800 pt-3 italic"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {t.note}
                  </p>
                )}
              </div>
            ))}
            {pageDiscipline[discipline] && (
              <Link
                href={pageDiscipline[discipline]}
                className="justify-self-start text-white/70 hover:text-white text-base underline underline-offset-4 decoration-[#FF0080] py-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Tout savoir sur les cours de {discipline.toLowerCase()} →
              </Link>
            )}
          </div>
        ))}

        {/* Bloc fidelite Kitesurf — monte en permanence, masque hors kitesurf */}
        <div
          className="mb-10 border border-[#FF0080]/20 bg-gray-900/60 px-6 py-5"
          hidden={activeTab !== "Kitesurf"}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#FF0080] text-xs">◆</span>
            <p
              className="uppercase tracking-widest text-xs text-[#FF0080]"
              style={{ fontFamily: "Mirloanne, serif" }}
            >
              Tarif fidelite — apres 4 seances pleines
            </p>
          </div>
          <div className="grid gap-3">
            {kiteLoyaltyRates.map((r) => (
              <div key={r.label} className="flex flex-col gap-1">
                <p
                  className="text-gray-400 text-xs uppercase tracking-widest"
                  style={{ fontFamily: "Mirloanne, serif" }}
                >
                  {r.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-white text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>
                    {r.after}
                  </p>
                  <p className="text-gray-600 text-sm line-through" style={{ fontFamily: "var(--font-cormorant)" }}>
                    {r.before}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Options perfectionnement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p
            className="uppercase tracking-widest text-xs text-[#FF0080] mb-4"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            Options & perfectionnement
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            {options.map((o) => (
              <div key={o.label} className="bg-gray-900 px-5 py-4 border border-gray-800">
                <p
                  className="text-white uppercase tracking-widest text-xs mb-1"
                  style={{ fontFamily: "Mirloanne, serif" }}
                >
                  {o.label}
                </p>
                <p
                  className="text-gray-400 text-sm mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {o.detail}
                </p>
                {"price" in o && o.price ? (
                  <p className="text-[#FF0080] text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>
                    {o.price}
                  </p>
                ) : o.note ? (
                  <p className="text-[#FF0080]/70 text-xs italic" style={{ fontFamily: "var(--font-cormorant)" }}>
                    {o.note}
                  </p>
                ) : (
                  <p className="text-gray-500 text-sm italic" style={{ fontFamily: "var(--font-cormorant)" }}>
                    Prix sur demande
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Note assurance */}
        <p
          className="text-gray-600 text-xs text-center mb-10"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          * Ces tarifs n’incluent pas le prix de la licence. Une assurance en responsabilité civile couvrant la pratique est obligatoire : vérifiez auprès de votre assureur, ou souscrivez une licence FFVL sur intranet.ffvl.fr avec le code école 21908.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="#reservation"
            className="border border-white text-white uppercase tracking-widest text-sm px-10 py-4 hover:bg-white hover:text-black transition-colors duration-300"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            Reserver un cours
          </Link>
          <Link
            href="/location-kitesurf-wingfoil-martinique"
            className="text-white/70 hover:text-white uppercase tracking-widest text-sm px-6 py-4 underline underline-offset-8 decoration-[#FF0080]"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            Deja autonome ? Louer du materiel
          </Link>
        </div>

      </div>
    </section>
  );
}
