import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, disciplineServiceSchema, faqPageSchema } from "@/lib/schema";
import { tarifs, options, kiteLoyaltyRates, type Tarif } from "@/data/tarifs";
import { pagesGlisse, type PageGlisse } from "@/data/pages-glisse";
import { stripAccents } from "@/lib/text";
import { ITINERAIRE, FICHE } from "@/data/lieu";
import type { Metadata } from "next";

/** Metadonnees communes : titre, description, canonical, Open Graph. */
export function metadataGlisse(page: PageGlisse): Metadata {
  return {
    title: page.titre,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.titre,
      description: page.description,
      url: `/${page.slug}`,
      type: "website",
      images: [{ url: page.image, alt: page.alt }],
    },
  };
}

/**
 * Gabarit des pages discipline et de la page du spot.
 *
 * Rendu entierement cote serveur, sans animation d'apparition : le texte est
 * dans le HTML servi, lisible par les crawlers des moteurs IA qui n'executent
 * pas le JavaScript (meme raison que les onglets de /ecole).
 */

const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

/** Le tracte de chaque discipline, et les options propres au kitesurf. */
function prestationsAnnexes(page: PageGlisse): Tarif[] {
  if (page.discipline === "Kitesurf") {
    return [
      ...options.map((o) => ({ label: o.label, detail: o.detail, price: o.price ?? "Sur demande" })),
      ...tarifs.Tracte.filter((t) => t.label.startsWith("Twin tip")),
    ];
  }
  if (page.discipline === "Wingfoil" || page.discipline === "Kitefoil") {
    return tarifs.Tracte.filter((t) => t.label.startsWith("Foil"));
  }
  return [];
}

function CarteTarif({ t }: { t: Tarif }) {
  return (
    <div className="bg-white border border-gray-200 px-5 py-4 flex items-start justify-between gap-4">
      <div>
        <p className="text-gray-900 uppercase tracking-widest text-sm" style={mirloanne}>
          {t.label}
        </p>
        <p className="text-gray-500 text-base" style={cormorant}>
          {t.detail}
        </p>
        {t.note && (
          <p className="text-gray-400 text-sm italic mt-1" style={cormorant}>
            {t.note}
          </p>
        )}
      </div>
      <p className="text-gray-900 text-xl whitespace-nowrap" style={cormorant}>
        {t.price}
      </p>
    </div>
  );
}

export default function PageGlisseVue({ page }: { page: PageGlisse }) {
  const grille = page.discipline ? tarifs[page.discipline] : [];
  const annexes = prestationsAnnexes(page);
  const url = `/${page.slug}`;
  const ariane = [
    { name: "Accueil", url: "/" },
    ...(page.discipline ? [{ name: "École", url: "/ecole" }] : []),
    { name: page.h1, url },
  ];
  const autres = pagesGlisse.filter((p) => p.slug !== page.slug);

  return (
    <main>
      <JsonLd data={breadcrumbSchema(ariane)} />
      {page.discipline && page.service && (
        <JsonLd
          data={disciplineServiceSchema({
            slug: page.slug,
            service: page.service,
            description: page.description,
            offres: [...grille, ...annexes].map((t) => ({ name: t.label, detail: t.detail, price: t.price })),
          })}
        />
      )}
      {page.questions.length > 0 && <JsonLd data={faqPageSchema(url, page.questions)} />}

      {/* En-tete */}
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden">
        <Image src={page.image} alt={page.alt} fill sizes="100vw" className="object-cover" loading="eager" fetchPriority="high" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <p className="uppercase tracking-widest text-xs text-[#FF0080] mb-4" style={mirloanne}>
            {stripAccents(page.surtitre)}
          </p>
          <h1 className="text-3xl md:text-6xl font-light text-white uppercase mb-5 max-w-4xl" style={mirloanne}>
            {stripAccents(page.h1)}
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl" style={cormorant}>
            {page.accroche}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:w-auto">
            <Link
              href="/ecole#reservation"
              className="bg-[#FF0080] border border-[#FF0080] text-white text-center uppercase tracking-widest text-sm px-8 py-3.5 hover:bg-white hover:text-[#FF0080] transition-colors duration-300"
              style={mirloanne}
            >
              Reserver un cours
            </Link>
            <Link
              href="/location-kitesurf-wingfoil-martinique"
              className="border border-white text-white text-center uppercase tracking-widest text-sm px-8 py-3.5 hover:bg-white hover:text-black transition-colors duration-300"
              style={mirloanne}
            >
              Louer du materiel
            </Link>
          </div>
        </div>
      </section>

      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="bg-[#f5f0e8] px-6 md:px-16 pt-8">
        <ol className="max-w-3xl mx-auto flex flex-wrap gap-2 text-sm text-gray-500" style={cormorant}>
          {ariane.map((a, i) => (
            <li key={a.url} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">›</span>}
              {i < ariane.length - 1 ? (
                <Link href={a.url} className="hover:text-gray-900 underline-offset-4 hover:underline py-2">
                  {a.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-gray-900 py-2">{a.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* Contenu */}
      <article className="bg-[#f5f0e8] px-6 md:px-16 py-12 md:py-16">
        <div className="max-w-3xl mx-auto space-y-12">
          {page.sections.map((s) => (
            <section key={s.titre}>
              <h2 className="text-gray-900 uppercase tracking-widest text-xl md:text-2xl mb-5" style={mirloanne}>
                {stripAccents(s.titre)}
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed" style={cormorant}>
                {s.paragraphes.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {s.liens?.map((l) => (
                  <p key={l.href}>
                    <Link href={l.href} className="text-[#FF0080] underline underline-offset-4">
                      {l.label}
                    </Link>
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {/* S'y rendre — pages sans grille, comme le spot */}
      {!page.discipline && (
        <section className="bg-white px-6 md:px-16 py-14">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
            <a
              href={ITINERAIRE}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white text-center uppercase tracking-widest text-sm px-8 py-4 hover:bg-[#FF0080] transition-colors duration-300"
              style={mirloanne}
            >
              Itineraire vers le spot
            </a>
            <a
              href={FICHE}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-900 text-gray-900 text-center uppercase tracking-widest text-sm px-8 py-4 hover:bg-gray-900 hover:text-white transition-colors duration-300"
              style={mirloanne}
            >
              Fiche Google et avis
            </a>
          </div>
        </section>
      )}

      {/* Tarifs */}
      {grille.length > 0 && (
        <section className="bg-white px-6 md:px-16 py-16" aria-labelledby="tarifs-discipline">
          <div className="max-w-3xl mx-auto">
            <h2 id="tarifs-discipline" className="text-gray-900 uppercase tracking-widest text-xl md:text-2xl mb-6" style={mirloanne}>
              Tarifs {stripAccents(page.discipline ?? "")}
            </h2>
            <div className="grid gap-3">
              {grille.map((t) => (
                <CarteTarif key={t.label} t={t} />
              ))}
            </div>

            {page.discipline === "Kitesurf" && (
              <p className="mt-4 text-gray-600 text-base" style={cormorant}>
                Tarif fidélité : {kiteLoyaltyRates.map((r) => `${r.label.toLowerCase()} à ${r.after} au lieu de ${r.before}`).join(", ")}, après 4 séances pleines.
              </p>
            )}

            {annexes.length > 0 && (
              <>
                <h3 className="text-gray-900 uppercase tracking-widest text-sm mt-10 mb-4" style={mirloanne}>
                  {page.discipline === "Kitesurf" ? "Progresser et tracte" : "Foil tracte"}
                </h3>
                <div className="grid gap-3">
                  {annexes.map((t) => (
                    <CarteTarif key={t.label} t={t} />
                  ))}
                </div>
              </>
            )}

            <p className="mt-8 text-gray-500 text-sm" style={cormorant}>
              Ces tarifs n’incluent pas le prix de la licence. Une assurance en responsabilité civile couvrant la
              pratique est obligatoire : la vôtre, ou une licence FFVL souscrite sur intranet.ffvl.fr avec le code
              école 21908.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/ecole#reservation"
                className="bg-gray-900 text-white text-center uppercase tracking-widest text-sm px-8 py-4 hover:bg-[#FF0080] transition-colors duration-300"
                style={mirloanne}
              >
                Demander un cours
              </Link>
              <Link
                href="/ecole"
                className="border border-gray-900 text-gray-900 text-center uppercase tracking-widest text-sm px-8 py-4 hover:bg-gray-900 hover:text-white transition-colors duration-300"
                style={mirloanne}
              >
                Toutes les formules
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Questions */}
      {page.questions.length > 0 && (
        <section id="questions" className="bg-[#f5f0e8] px-6 md:px-16 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-gray-900 uppercase tracking-widest text-xl md:text-2xl mb-8" style={mirloanne}>
              Questions frequentes
            </h2>
            <div className="space-y-8">
              {page.questions.map((q) => (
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
            <p className="mt-10 text-gray-600 text-base" style={cormorant}>
              D&apos;autres questions ?{" "}
              <Link href="/ecole#questions" className="text-[#FF0080] underline underline-offset-4">
                Toutes les questions fréquentes de l&apos;école
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* Maillage */}
      <section className="bg-gray-950 px-6 md:px-16 py-14">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#FF0080] uppercase tracking-widest text-xs mb-6" style={mirloanne}>
            A decouvrir aussi
          </p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {[
              ...autres.map((p) => ({ href: `/${p.slug}`, label: p.h1 })),
              { href: "/location-kitesurf-wingfoil-martinique", label: "Location de matériel" },
              { href: "/ecole", label: "L'école et toutes ses formules" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between border border-white/15 px-5 py-4 text-white hover:border-[#FF0080] transition-colors duration-300"
                  style={cormorant}
                >
                  <span className="text-lg">{l.label}</span>
                  <span aria-hidden="true" className="text-[#FF0080]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
