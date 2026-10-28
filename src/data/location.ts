// Tarifs de location de materiel — source unique.
//
// Grille officielle de l'ecole, saison 2025-2026 (PDF du 28 octobre 2026). Lue
// par la section Location de /ecole, la FAQ, /llms.txt et le chatbot : un prix
// modifie ici l'est partout.

export type LigneLocation = {
  materiel: string;
  demiJournee: string;
  journee: string;
  semaine: string;
};

export type FamilleLocation = { famille: string; lignes: LigneLocation[] };

export const location: FamilleLocation[] = [
  {
    famille: "Kitesurf",
    lignes: [
      { materiel: "Aile de kite", demiJournee: "50 €", journee: "70 €", semaine: "300 €" },
      { materiel: "Planche twin tip", demiJournee: "20 €", journee: "30 €", semaine: "160 €" },
      { materiel: "Aile + planche", demiJournee: "60 €", journee: "90 €", semaine: "400 €" },
    ],
  },
  {
    famille: "Foil & wing",
    lignes: [
      { materiel: "Foil", demiJournee: "70 €", journee: "100 €", semaine: "500 €" },
      { materiel: "Wing", demiJournee: "40 €", journee: "60 €", semaine: "290 €" },
      { materiel: "Foil + wing", demiJournee: "110 €", journee: "160 €", semaine: "800 €" },
    ],
  },
  {
    famille: "Surf & accessoires",
    lignes: [
      { materiel: "Planche de surf", demiJournee: "30 €", journee: "40 €", semaine: "180 €" },
      { materiel: "Harnais", demiJournee: "15 €", journee: "20 €", semaine: "80 €" },
      { materiel: "Barre seule", demiJournee: "15 €", journee: "20 €", semaine: "80 €" },
      { materiel: "Leash seul", demiJournee: "5 €", journee: "8 €", semaine: "35 €" },
      { materiel: "Pompe seule", demiJournee: "5 €", journee: "8 €", semaine: "35 €" },
    ],
  },
];

/**
 * Les packs de la grille, moins chers que leurs elements loues separement
 * (aile + planche : 60 € la demi-journee, contre 50 + 20 €). Le formulaire
 * de demande les applique d'office quand les deux elements sont coches.
 */
export const packs = [
  { pack: "Aile + planche", elements: ["Aile de kite", "Planche twin tip"] },
  { pack: "Foil + wing", elements: ["Foil", "Wing"] },
] as const;

/** La grille se lit en demi-journee, journee et 7 journees. */
export const DUREES = ["1/2 journee", "1 journee", "7 journees"] as const;

/** Niveau exige, tel qu'il figure en tete de la grille. */
export const NIVEAU_REQUIS =
  "Réservée aux kiteurs autonomes : gréer, décoller et atterrir, remonter au vent. Sous réserve de matériel disponible.";

export const conditionsLocation = [
  "Un contrat de location est à remplir et à signer.",
  "Une pièce d'identité est demandée et laissée en dépôt de garantie pendant toute la durée de la location.",
  "Aucune assurance individuelle accident n'est incluse dans la location.",
];
