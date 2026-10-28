import SectionTitle from "../SectionTitle";
import { location, DUREES, NIVEAU_REQUIS, conditionsLocation } from "@/data/location";
import EcoleLocationDemande from "./EcoleLocationDemande";

/**
 * Grille de location, rendue cote serveur : les prix sont dans le HTML servi,
 * lisibles par les crawlers qui n'executent pas le JavaScript.
 *
 * Un vrai tableau plutot que des cartes : la grille se lit en croisant materiel
 * et duree. Sur mobile, les trois colonnes de prix tiennent en 390 px avec un
 * libelle sur deux lignes au besoin.
 */
export default function EcoleLocation() {
  return (
    <section id="location" className="bg-white py-24 px-4 md:px-16 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Location de materiel" className="mb-6" />

        <p
          className="text-center text-gray-600 max-w-2xl mx-auto mb-12"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {NIVEAU_REQUIS}
        </p>

        <div className="border border-gray-200">
          <table className="w-full text-left" style={{ fontFamily: "var(--font-cormorant)" }}>
            <caption className="sr-only">Tarifs de location de matériel, saison 2025-2026</caption>
            <thead>
              <tr className="bg-gray-950 text-white">
                <th
                  scope="col"
                  className="px-3 md:px-6 py-4 text-[11px] md:text-xs uppercase tracking-widest font-normal"
                  style={{ fontFamily: "Mirloanne, serif" }}
                >
                  Materiel
                </th>
                {DUREES.map((d) => (
                  <th
                    key={d}
                    scope="col"
                    className="px-2 md:px-6 py-4 text-[11px] md:text-xs uppercase tracking-widest font-normal text-right"
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            {location.map((f) => (
              <tbody key={f.famille}>
                <tr className="bg-[#f5f0e8] border-t border-gray-200">
                  <th
                    scope="colgroup"
                    colSpan={4}
                    className="px-3 md:px-6 pt-4 pb-2 text-[11px] uppercase tracking-widest font-normal text-[#FF0080]"
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    {f.famille}
                  </th>
                </tr>
                {f.lignes.map((l) => (
                  <tr key={l.materiel} className="border-t border-gray-100">
                    <th scope="row" className="px-3 md:px-6 py-3 text-gray-900 font-normal text-base">
                      {l.materiel}
                    </th>
                    <td className="px-2 md:px-6 py-3 text-right text-gray-700 whitespace-nowrap">{l.demiJournee}</td>
                    <td className="px-2 md:px-6 py-3 text-right text-gray-700 whitespace-nowrap">{l.journee}</td>
                    <td className="px-2 md:px-6 py-3 text-right text-gray-700 whitespace-nowrap">{l.semaine}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <ul
          className="mt-8 space-y-2 text-gray-500 text-sm max-w-2xl mx-auto list-disc pl-5"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {conditionsLocation.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <div className="mt-12 max-w-2xl mx-auto">
          <EcoleLocationDemande />
          <p className="mt-6 text-center text-gray-500 text-base" style={{ fontFamily: "var(--font-cormorant)" }}>
            Plus simple par téléphone ?{" "}
            <a href="tel:+596596762531" className="text-[#FF0080] underline underline-offset-4">Appelez l&apos;école</a>
            {" "}ou{" "}
            <a href="https://wa.me/596696416727" target="_blank" rel="noopener noreferrer" className="text-[#FF0080] underline underline-offset-4">
              écrivez-nous sur WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
