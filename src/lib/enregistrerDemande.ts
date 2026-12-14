import { getSupabase } from "./supabase";

/**
 * Attentes avant chaque nouvel essai d'enregistrement. Le 13 decembre 2026, la
 * base Supabase etait en hibernation et repondait 526 : la demande etait
 * perdue au premier echec, sans que la boutique en sache rien.
 */
const ATTENTES_MS = [1000, 3000];
const DELAI_MAX_MS = 6000;

/**
 * Enregistre une demande de formulaire, en reessayant si la base ne repond pas.
 * Renvoie false si tous les essais echouent : l'appelant doit alors prevenir la
 * boutique par courriel, seule trace restante de la demande.
 *
 * `id` est obligatoire et fixe par l'appelant : c'est lui qui empeche un nouvel
 * essai de creer un doublon.
 */
export async function enregistrerDemande(
  table: "submissions" | "shop_reservations",
  ligne: { id: string } & Record<string, unknown>
): Promise<boolean> {
  for (let essai = 0; essai <= ATTENTES_MS.length; essai++) {
    if (essai > 0) await new Promise((r) => setTimeout(r, ATTENTES_MS[essai - 1]));
    try {
      const { error } = await getSupabase()
        .from(table)
        .insert(ligne)
        .abortSignal(AbortSignal.timeout(DELAI_MAX_MS));
      // 23505 : l'essai precedent avait bien ecrit la ligne, seule sa reponse
      // s'est perdue.
      if (!error || error.code === "23505") return true;
      // Tronque : en panne, Supabase renvoie une page HTML entiere.
      console.error(`[${table}] enregistrement, essai ${essai + 1}:`, error.code, String(error.message).slice(0, 200));
    } catch (err) {
      console.error(`[${table}] enregistrement, essai ${essai + 1}:`, err);
    }
  }
  return false;
}
