import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import EcoleLocation from "@/components/ecole/EcoleLocation";
import { breadcrumbSchema, faqPageSchema, locationServiceSchema } from "@/lib/schema";
import { location } from "@/data/location";

/**
 * Page location. Jusqu'au 12/11/2026, la grille vivait sur /ecole#location :
 * un fragment ne se classe pas seul, et Google montrait /shop sur "location
 * kitesurf martinique". Les cinq anciennes URL "location" des sites
 * precedents redirigent ici (redirections-anciennes-urls.mjs).
 */

const URL = "/location-kitesurf-wingfoil-martinique";
const titre = "Location de kitesurf, wingfoil et surf en Martinique";
const description =
  "Location d'aile de kite, planche, foil, wing et planche de surf à Pointe Faula, Le Vauclin : à la demi-journée, à la journée ou à la semaine, pour pratiquants autonomes.";

export const metadata: Metadata = {
  title: titre,
  description,
  alternates: { canonical: URL },
  openGraph: {
    title: titre,
    description,
    url: URL,
    type: "website",
    images: [{ url: "/hero_materiel.jpg", alt: "Saut en kitesurf devant une plage bordée de cocotiers" }],
  },
};

export const revalidate = 3600;

const ligne = (materiel: string) => location.flatMap((f) => f.lignes).find((l) => l.materiel === materiel);

const questions = [
  {
    question: "Qui peut louer du matériel chez Airfly ?",
    reponse:
      "La location est réservée aux pratiquants autonomes : savoir gréer, décoller et atterrir, et remonter au vent. Elle se fait sous réserve de matériel disponible. Pour apprendre, l'école propose des cours avec tout le matériel fourni.",
  },
  {
    question: "Que faut-il prévoir pour louer ?",
    reponse:
      "Un contrat de location est à remplir et à signer, et une pièce d'identité est laissée en dépôt de garantie pendant toute la durée de la location. Aucune assurance individuelle accident n'est incluse dans la location.",
  },
  {
    question: "Aile et planche ensemble coûtent-elles moins cher ?",
    reponse: `Oui. Le pack aile + planche coûte ${ligne("Aile + planche")?.journee} la journée, contre ${ligne("Aile de kite")?.journee} pour l'aile seule et ${ligne("Planche twin tip")?.journee} pour la planche seule. De même, le pack foil + wing est à ${ligne("Foil + wing")?.journee} la journée.`,
  },
];

const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

export default function LocationPage() {
  return (
    <main>
      <JsonLd data={locationServiceSchema(URL, location)} />
      <JsonLd data={faqPageSchema(URL, questions)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Location de matériel", url: URL },
        ])}
      />

      <section className="relative h-[55vh] min-h-[420px] overflow-hidden">
        <Image
          src="/hero_materiel.jpg"
          alt="Saut en kitesurf devant une plage bordée de cocotiers"
          fill
          sizes="100vw"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <p className="uppercase tracking-widest text-xs text-[#FF0080] mb-4" style={mirloanne}>
            Pointe Faula — Le Vauclin
          </p>
          <h1 className="text-3xl md:text-6xl font-light text-white uppercase mb-5 max-w-4xl" style={mirloanne}>
            Location kitesurf et wingfoil en Martinique
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl" style={cormorant}>
            Aile, planche, foil, wing ou planche de surf, loués directement sur le spot.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f0e8] px-6 md:px-16 py-14">
        <div className="max-w-3xl mx-auto space-y-4 text-gray-700 text-lg leading-relaxed" style={cormorant}>
          <p>
            Vous savez naviguer en autonomie et vous voyagez léger ? Airfly loue son matériel sur la plage de Pointe
            Faula, au Vauclin, à la demi-journée, à la journée ou pour 7 journées. Vous partez directement sur le lagon
            des hauts fonds de Massy Massy : eau plate derrière la barrière de corail, vent régulier de 12 à 20 nœuds,
            saison forte de novembre à mai.
          </p>
          <p>
            Pas encore autonome ?{" "}
            <Link href="/kitesurf-martinique" className="text-[#FF0080] underline underline-offset-4">
              Les cours de kitesurf
            </Link>{" "}
            et{" "}
            <Link href="/wingfoil-martinique" className="text-[#FF0080] underline underline-offset-4">
              de wingfoil
            </Link>{" "}
            se font avec tout le matériel fourni. La navigation encadrée aide aussi à franchir le pas.
          </p>
        </div>
      </section>

      <EcoleLocation />

      <section id="questions" className="bg-[#f5f0e8] px-6 md:px-16 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-gray-900 uppercase tracking-widest text-xl md:text-2xl mb-8" style={mirloanne}>
            Questions frequentes
          </h2>
          <div className="space-y-8">
            {questions.map((q) => (
              <div key={q.question}>
                <h3 className="text-gray-900 text-xl mb-2 font-medium" style={cormorant}>
                  {q.question}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed" style={cormorant}>
                  {q.reponse}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
