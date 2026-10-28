"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HoneypotField from "../HoneypotField";
import { location, packs, DUREES, type LigneLocation } from "@/data/location";

/**
 * Demande de location. Elle emprunte le circuit des demandes de cours
 * (/api/reservation, Supabase, courriels, /admin/demandes) avec "Location"
 * pour discipline : la boutique traite les deux au meme endroit, et la
 * confirmation part avec le meme bouton.
 *
 * Le materiel choisi, la duree et l'estimation tiennent dans le champ
 * `prestation`, ce qui evite toute nouvelle colonne en base.
 */

type Duree = (typeof DUREES)[number];

const PRIX: Record<Duree, keyof Omit<LigneLocation, "materiel">> = {
  "1/2 journee": "demiJournee",
  "1 journee": "journee",
  "7 journees": "semaine",
};

const montant = (prix: string) => Number.parseInt(prix, 10) || 0;

/**
 * Remplace par le pack les elements qui le composent, quand ils sont tous
 * coches : le client paie le tarif pack sans avoir a le chercher.
 */
function regrouper(choix: string[]): string[] {
  let resultat = choix;
  for (const { pack, elements } of packs) {
    if (elements.every((e) => resultat.includes(e))) {
      resultat = [...resultat.filter((m) => !(elements as readonly string[]).includes(m)), pack];
    }
  }
  return resultat;
}

/** Le pack qui contient deja ce materiel, s'il est coche. */
const packQuiContient = (materiel: string, choix: string[]) =>
  packs.find((p) => (p.elements as readonly string[]).includes(materiel) && choix.includes(p.pack))?.pack;

const inputClass = "w-full border border-gray-200 bg-[#f5f0e8] px-4 py-3 text-gray-900 focus:outline-none focus:border-[#FF0080] transition-colors";
const labelClass = "block text-xs uppercase tracking-widest text-gray-500 mb-2";
const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

export default function EcoleLocationDemande() {
  const [choix, setChoix] = useState<string[]>([]);
  const [duree, setDuree] = useState<Duree>("1 journee");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const lignes = location.flatMap((f) => f.lignes);
  const estimation = lignes
    .filter((l) => choix.includes(l.materiel))
    .reduce((total, l) => total + montant(l[PRIX[duree]]), 0);

  const [infoPack, setInfoPack] = useState("");

  const basculer = (materiel: string) => {
    if (choix.includes(materiel)) {
      setChoix(choix.filter((m) => m !== materiel));
      setInfoPack("");
      return;
    }
    // Element deja compris dans un pack coche : rien a ajouter.
    const inclus = packQuiContient(materiel, choix);
    if (inclus) {
      setInfoPack(`${materiel} est déjà compris dans le pack « ${inclus} ».`);
      return;
    }
    const suivant = regrouper([...choix, materiel]);
    const pack = suivant.find((m) => !choix.includes(m) && m !== materiel);
    setChoix(suivant);
    setInfoPack(pack ? `Regroupé au tarif pack « ${pack} », plus avantageux.` : "");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (choix.length === 0) {
      setError("Choisissez au moins un materiel.");
      return;
    }
    setLoading(true);
    setError("");

    const data = Object.fromEntries(new FormData(e.currentTarget));
    // Dans l'ordre de la grille, quel que soit l'ordre des clics.
    const materiel = lignes.filter((l) => choix.includes(l.materiel)).map((l) => l.materiel).join(" + ");

    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          discipline: "Location",
          prestation: `${materiel} — ${duree} (estimation ${estimation} €)`,
          niveau: "Autonome",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erreur envoi");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'envoi.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        className="text-center py-12 border border-gray-200"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[#FF0080] text-4xl mb-4">◆</p>
        <p className="text-gray-900 text-2xl uppercase tracking-widest mb-3" style={mirloanne}>
          Demande envoyee !
        </p>
        <p className="text-gray-500 text-lg px-6" style={cormorant}>
          On vérifie la disponibilité du matériel et on vous recontacte sous 24h.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 border border-gray-200 p-5 md:p-8">
      <p className="text-gray-900 uppercase tracking-widest text-sm text-center" style={mirloanne}>
        Demande de location
      </p>

      {/* Materiel */}
      <fieldset>
        <legend className={labelClass} style={mirloanne}>Materiel</legend>
        <div className="space-y-4">
          {location.map((f) => (
            <div key={f.famille}>
              <p className="text-[#FF0080] text-[11px] uppercase tracking-widest mb-2" style={mirloanne}>
                {f.famille}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {f.lignes.map((l) => (
                  <label
                    key={l.materiel}
                    className="flex items-center justify-between gap-3 border border-gray-200 bg-[#f5f0e8] px-4 py-3 cursor-pointer hover:border-[#FF0080] transition-colors duration-200 has-[:checked]:border-[#FF0080]"
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={choix.includes(l.materiel)}
                        onChange={() => basculer(l.materiel)}
                        className="accent-[#FF0080]"
                      />
                      <span className="text-gray-900 text-base" style={cormorant}>{l.materiel}</span>
                    </span>
                    <span className="text-gray-500 text-sm whitespace-nowrap" style={cormorant}>
                      {l[PRIX[duree]]}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        {infoPack && (
          <p className="mt-3 text-[#FF0080] text-sm" style={cormorant} role="status">
            {infoPack}
          </p>
        )}
      </fieldset>

      {/* Duree */}
      <fieldset>
        <legend className={labelClass} style={mirloanne}>Duree</legend>
        <div className="grid grid-cols-3">
          {DUREES.map((d) => (
            <label
              key={d}
              className="flex items-center justify-center text-center border border-gray-200 bg-[#f5f0e8] cursor-pointer px-2 py-3 text-sm text-gray-700 transition-colors duration-200 has-[:checked]:bg-[#FF0080] has-[:checked]:text-white has-[:checked]:border-[#FF0080] [&:not(:last-child)]:border-r-0"
              style={cormorant}
            >
              <input type="radio" name="duree" value={d} checked={duree === d} onChange={() => setDuree(d)} className="sr-only" />
              {d.replace("journee", "journée").replace("journees", "journées")}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Date & creneau */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} style={mirloanne} htmlFor="location-date">
            {duree === "7 journees" ? "Premier jour" : "Date souhaitee"}
          </label>
          <input required id="location-date" type="date" name="date_souhaitee" className={inputClass} style={cormorant} />
        </div>
        {duree === "1/2 journee" && (
          <div>
            <p className={labelClass} style={mirloanne}>Creneau</p>
            <div className="flex h-[46px]">
              {(["Matin", "Apres-midi"] as const).map((slot) => (
                <label
                  key={slot}
                  className="flex-1 flex items-center justify-center border border-gray-200 bg-[#f5f0e8] cursor-pointer text-sm text-gray-700 transition-colors duration-200 has-[:checked]:bg-[#FF0080] has-[:checked]:text-white has-[:checked]:border-[#FF0080] first:border-r-0"
                  style={cormorant}
                >
                  <input required type="radio" name="creneau" value={slot} className="sr-only" />
                  {slot === "Apres-midi" ? "Après-midi" : slot}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Estimation */}
      <div className="flex items-baseline justify-between border-t border-b border-gray-200 py-4">
        <p className="text-gray-500 text-xs uppercase tracking-widest" style={mirloanne}>Estimation</p>
        <p className="text-gray-900 text-2xl" style={cormorant}>
          {estimation > 0 ? `${estimation} €` : "—"}
        </p>
      </div>

      {/* Identite */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} style={mirloanne} htmlFor="location-prenom">Prenom</label>
          <input required id="location-prenom" type="text" name="prenom" className={inputClass} style={cormorant} />
        </div>
        <div>
          <label className={labelClass} style={mirloanne} htmlFor="location-nom">Nom</label>
          <input required id="location-nom" type="text" name="nom" className={inputClass} style={cormorant} />
        </div>
        <div>
          <label className={labelClass} style={mirloanne} htmlFor="location-email">Email</label>
          <input required id="location-email" type="email" name="email" className={inputClass} style={cormorant} />
        </div>
        <div>
          <label className={labelClass} style={mirloanne} htmlFor="location-tel">Telephone</label>
          <input required id="location-tel" type="tel" name="telephone" className={inputClass} style={cormorant} />
        </div>
      </div>

      <div>
        <label className={labelClass} style={mirloanne} htmlFor="location-message">Precisions (optionnel)</label>
        <textarea
          id="location-message"
          rows={3}
          name="message"
          placeholder="Taille d'aile souhaitée, votre poids, nombre de jours…"
          className={`${inputClass} resize-none`}
          style={cormorant}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input required type="checkbox" name="autonomie" value="oui" className="accent-[#FF0080] mt-1.5" />
        <span className="text-gray-600 text-base" style={cormorant}>
          Je suis autonome : je sais gréer, décoller et atterrir, et remonter au vent.
        </span>
      </label>

      {error && (
        <p className="text-red-500 text-sm text-center" style={cormorant}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gray-900 text-white uppercase tracking-widest text-sm py-4 hover:bg-[#FF0080] transition-colors duration-300 disabled:opacity-50"
        style={mirloanne}
      >
        {loading ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>

      <p className="text-gray-400 text-sm text-center" style={cormorant}>
        Rien n&apos;est payé en ligne : on vérifie la disponibilité et on vous confirme sous 24h.
      </p>

      <HoneypotField />
    </form>
  );
}
