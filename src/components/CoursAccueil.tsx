import Link from "next/link";
import { tarifs, type Discipline } from "@/data/tarifs";
import { stripAccents } from "@/lib/text";

/**
 * Les cours, sur l'accueil.
 *
 * Releve Search Console du 14/12/2026 : sur "kitesurf martinique" et
 * "wingfoil martinique", c'est l'accueil qui se classe (11e), et les pages
 * discipline sont au-dela de la 50e place. L'accueil ne les liait que depuis le
 * pied de page et ne decrivait pas les cours. Cette section corrige les deux.
 *
 * Composant serveur, sans animation : le texte est dans le HTML servi.
 */

const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

const prix = (discipline: Discipline, label: string) =>
  tarifs[discipline].find((t) => t.label === label)?.price;

const cours = [
  {
    href: "/kitesurf-martinique",
    titre: "Cours de kitesurf",
    texte:
      "Pilotage de l'aile, body drag, puis départ sur la planche : trois heures de cours, trois élèves au maximum, avec pied sur une grande partie de la zone école.",
    formule: "Cours collectif",
    prix: prix("Kitesurf", "Cours collectif"),
  },
  {
    href: "/wingfoil-martinique",
    titre: "Cours de wingfoil",
    texte:
      "Une aile tenue à la main, sans lignes ni barre. On commence sur un paddle pour apprivoiser la wing, puis on passe sur le foil, à deux élèves au maximum.",
    formule: "Initiation",
    prix: prix("Wingfoil", "Initiation wing"),
  },
  {
    href: "/kitefoil-martinique",
    titre: "Cours de kitefoil",
    texte:
      "Pour les kitesurfeurs qui pilotent déjà leur aile et veulent voler au-dessus de l'eau, en cours solo ou duo, avec l'option du foil tracté derrière bateau.",
    formule: "Cours duo",
    prix: prix("Kitefoil", "Cours duo"),
  },
];

export default function CoursAccueil() {
  return (
    <section id="cours" className="bg-white px-6 py-20 md:px-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-2xl md:text-3xl font-light text-gray-900 uppercase tracking-widest text-center mb-6"
          style={mirloanne}
        >
          Kitesurf et wingfoil en Martinique
        </h2>
        <p className="max-w-3xl mx-auto text-center text-gray-700 text-lg leading-relaxed mb-12" style={cormorant}>
          L&apos;école Airfly enseigne le kitesurf, le wingfoil et le kitefoil toute l&apos;année au Vauclin, sur le
          lagon de{" "}
          <Link href="/spot-pointe-faula" className="text-[#FF0080] underline underline-offset-4">
            Pointe Faula
          </Link>
          . Moniteur diplômé, bateau de sécurité et matériel sont compris dans chaque cours.
        </p>

        <ul className="grid gap-5 md:grid-cols-3">
          {cours.map((c) => (
            <li key={c.href} className="flex">
              <Link
                href={c.href}
                className="group flex flex-col w-full border border-gray-200 p-7 hover:border-[#FF0080] transition-colors duration-300"
              >
                <h3 className="text-gray-900 uppercase tracking-widest text-lg mb-3" style={mirloanne}>
                  {stripAccents(c.titre)}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6" style={cormorant}>
                  {c.texte}
                </p>
                <p className="mt-auto flex items-baseline justify-between gap-3 text-gray-900 text-lg" style={cormorant}>
                  <span>
                    {c.formule} : {c.prix}
                  </span>
                  <span aria-hidden="true" className="text-[#FF0080]">→</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-gray-700 text-lg" style={cormorant}>
          Vous préparez votre séjour ?{" "}
          <Link href="/guide-kitesurf-martinique" className="text-[#FF0080] underline underline-offset-4">
            Le guide des spots de kitesurf en Martinique
          </Link>{" "}
          : saison, vent et niveau demandé.
        </p>
      </div>
    </section>
  );
}
