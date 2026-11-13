import Link from "next/link";
import { location } from "@/data/location";

/**
 * Encart location de /ecole. La grille complete et le formulaire vivent sur
 * leur propre page depuis le 13/11/2026 : les garder ici aussi aurait
 * duplique le contenu et partage le classement entre deux URL. L'ancre
 * #location reste, pour les liens deja publies.
 */

const lignes = location.flatMap((f) => f.lignes);
const prix = (materiel: string) => lignes.find((l) => l.materiel === materiel)?.journee;

const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

export default function EcoleLocationApercu() {
  return (
    <section id="location" className="bg-white py-20 px-6 md:px-16 scroll-mt-20">
      <div className="max-w-3xl mx-auto border border-gray-200 px-6 py-10 md:px-12 text-center">
        <p className="text-[#FF0080] uppercase tracking-widest text-xs mb-3" style={mirloanne}>
          Deja autonome ?
        </p>
        <h2 className="text-gray-900 uppercase tracking-widest text-2xl md:text-3xl mb-5" style={mirloanne}>
          Location de materiel
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-8" style={cormorant}>
          Aile de kite à {prix("Aile de kite")} la journée, pack aile + planche à {prix("Aile + planche")}, foil +
          wing à {prix("Foil + wing")} : louez directement sur le spot, à la demi-journée, à la journée ou à la
          semaine.
        </p>
        <Link
          href="/location-kitesurf-wingfoil-martinique"
          className="inline-block bg-gray-900 text-white uppercase tracking-widest text-sm px-10 py-4 hover:bg-[#FF0080] transition-colors duration-300"
          style={mirloanne}
        >
          Tarifs et demande de location
        </Link>
      </div>
    </section>
  );
}
