"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { location } from "@/data/location";

// Prix d'appel de la location : la demi-journee la moins chere hors accessoires
// (aile, planche, foil, wing, surf), lue dans la grille.
const desLocation = location
  .filter((f) => f.famille !== "Surf & accessoires")
  .flatMap((f) => f.lignes)
  .reduce((min, l) => Math.min(min, Number.parseInt(l.demiJournee, 10)), Infinity);

export default function EcoleHero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      <Image
        src="/hero_ecole.jpg"
        alt="Ecole de glisse Airfly"
        fill
        className="object-cover"
        preload
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="uppercase tracking-widest text-xs text-[#FF0080] mb-4"
          style={{ fontFamily: "Mirloanne, serif" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Pointe Faula — Vauclin, Martinique
        </motion.p>
        <motion.h1
          className="text-4xl md:text-6xl font-light text-white uppercase mb-6 max-w-4xl"
          style={{ fontFamily: "Mirloanne, serif" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Le titre principal portait "Ecole de glisse", sans "kitesurf" ni
              "Martinique" : la page la plus fournie du site ne nommait pas son
              sujet (audit du 12/11/2026). Pas d'accents : Mirloanne n'en a pas. */}
          Ecole de kitesurf en Martinique
        </motion.h1>
        <motion.p
          className="text-white/80 text-lg md:text-xl max-w-xl"
          style={{ fontFamily: "var(--font-cormorant)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Kitesurf · Wingfoil · Kitefoil — cours tous niveaux, tous âges, et location de matériel sur le spot
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:w-auto"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link
            href="#reservation"
            className="bg-[#FF0080] border border-[#FF0080] text-white text-center uppercase tracking-widest text-sm px-8 py-3.5 hover:bg-white hover:text-[#FF0080] transition-colors duration-300"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            Reserver un cours
          </Link>
          <Link
            href="/location-kitesurf-wingfoil-martinique"
            className="border border-white text-white text-center uppercase tracking-widest text-sm px-8 py-3.5 hover:bg-white hover:text-black transition-colors duration-300"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            Louer du materiel · des {desLocation} €
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
