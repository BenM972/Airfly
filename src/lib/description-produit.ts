// Meta description d'une fiche produit.
//
// Elle reprenait les 155 premiers caracteres de la description WooCommerce,
// coupes par "…" : 54 fiches sur 64 s'affichaient tronquees dans Google, sans
// prix ni lieu (audit du 12/11/2026). Elle est desormais composee de phrases
// entieres : le produit, son prix, le lieu et le retrait en boutique.
//
// Aucune phrase n'est reprise de la fiche : essayee, elle donnait des extraits
// comme "La protection solaire, c'est bien." a la place du lieu, qui compte
// davantage pour une recherche locale.

import { toPlainText, type WCProduct } from "./woocommerce";
import { etatDuProduit } from "./shop-categories";

/** Au-dela, Google coupe l'extrait sur mobile comme sur ordinateur. */
const LONGUEUR_MAX = 160;

/** "1490" -> "1 490 €", "251.3" -> "251,30 €". */
function formaterPrix(brut: string): string | null {
  const n = Number(brut);
  if (!brut || !Number.isFinite(n) || n <= 0) return null;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  })
    .format(n)
    // Intl separe les milliers par une espace fine insecable : Google l'affiche
    // mal dans certains extraits. Une espace normale suffit.
    .replace(/[\u202f\u00a0]/g, " ");
}

/**
 * "A partir de" seulement si les variantes ont des prix differents. La plupart
 * des fiches sont variables (une variante par taille) a prix unique, et chaque
 * aile d'occasion n'a qu'une variante. WooCommerce rend une fourchette avec un
 * tiret entre deux montants : c'est le seul indice disponible sans charger les
 * variantes.
 */
function aPlusieursPrix(product: WCProduct): boolean {
  return product.type === "variable" && /&ndash;|–/.test(product.price_html ?? "");
}

export function descriptionProduit(product: WCProduct): string {
  // "Aile de Kitesurf Dice SLS 2025 12m | Duotone" -> "... 12m Duotone"
  const nom = toPlainText(product.name, 120).replace(/\s*\|\s*/g, " ");
  const occasion = etatDuProduit(product) === "https://schema.org/UsedCondition";
  const prix = formaterPrix(product.price);
  const prixTexte = prix ? ` à ${aPlusieursPrix(product) ? "partir de " : ""}${prix}` : "";
  const article = `${nom}${occasion ? " d'occasion" : ""}${prixTexte}`;

  const retrait = "Retrait en boutique, sans prépaiement.";
  const candidats = [
    `${article} au surf shop Airfly, Pointe Faula, Le Vauclin (Martinique). ${retrait}`,
    `${article} chez Airfly, Le Vauclin (Martinique). ${retrait}`,
    `${article} chez Airfly, Le Vauclin (Martinique).`,
  ];
  return candidats.find((c) => c.length <= LONGUEUR_MAX) ?? `${article}.`;
}
