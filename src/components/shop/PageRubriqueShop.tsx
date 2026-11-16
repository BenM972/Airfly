import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ShopCatalogue from "./ShopCatalogue";
import { breadcrumbSchema, faqPageSchema, shopCollectionSchema } from "@/lib/schema";
import { getCategories, getProducts, toCatalogueProduct, type WCProduct } from "@/lib/woocommerce";
import { CATEGORY_MAP } from "@/lib/shop-categories";
import { rubriquesShop, type RubriqueShop } from "@/data/rubriques-shop";
import { stripAccents } from "@/lib/text";

/** Metadonnees d'une rubrique : canonical propre, contrairement a /shop?cat=. */
export function metadataRubrique(r: RubriqueShop): Metadata {
  const url = `/shop/${r.univers}`;
  return {
    title: r.titre,
    description: r.description,
    alternates: { canonical: url },
    openGraph: {
      title: r.titre,
      description: r.description,
      url,
      type: "website",
      images: [{ url: r.image, alt: r.alt }],
    },
  };
}

const mirloanne = { fontFamily: "Mirloanne, serif" };
const cormorant = { fontFamily: "var(--font-cormorant)" };

function dansRubrique(p: WCProduct, r: RubriqueShop): boolean {
  const slugs = CATEGORY_MAP[r.univers];
  return p.categories.some((c) => slugs.includes(c.slug));
}

/** Marques reellement en rayon, par nombre de produits decroissant. */
function marquesEnRayon(produits: WCProduct[]): string[] {
  const compte = new Map<string, number>();
  for (const p of produits) {
    const nom = p.brands?.[0]?.name;
    if (nom) compte.set(nom, (compte.get(nom) ?? 0) + 1);
  }
  return [...compte.entries()].sort((a, b) => b[1] - a[1]).map(([nom]) => nom);
}

/**
 * Page rubrique du shop : en-tete et texte rendus cote serveur, puis le
 * catalogue habituel, ouvert sur l'onglet de la rubrique. Le catalogue garde
 * ses filtres et sa vue tableau Occasion : la page ajoute un contexte lisible
 * par Google, elle ne remplace pas l'experience d'achat.
 */
export default async function PageRubriqueShop({ rubrique }: { rubrique: RubriqueShop }) {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const enRayon = products.filter((p) => dansRubrique(p, rubrique));
  const marques = marquesEnRayon(enRayon);
  const url = `/shop/${rubrique.univers}`;
  const ariane = [
    { name: "Accueil", url: "/" },
    { name: "Shop", url: "/shop" },
    { name: rubrique.nom, url },
  ];
  const autres = rubriquesShop.filter((r) => r.univers !== rubrique.univers);

  return (
    <main>
      <JsonLd
        data={shopCollectionSchema(enRayon, { name: rubrique.titre, description: rubrique.description, url })}
      />
      <JsonLd data={breadcrumbSchema(ariane)} />
      <JsonLd data={faqPageSchema(url, rubrique.questions)} />

      {/* En-tete */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image src={rubrique.image} alt={rubrique.alt} fill sizes="100vw" className="object-cover" loading="eager" fetchPriority="high" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <p className="uppercase tracking-widest text-xs text-[#FF0080] mb-4" style={mirloanne}>
            Surf shop Airfly
          </p>
          <h1 className="text-3xl md:text-6xl font-light text-white uppercase mb-5 max-w-4xl" style={mirloanne}>
            {stripAccents(rubrique.h1)}
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl" style={cormorant}>
            {rubrique.accroche}
          </p>
          <a
            href="#catalogue"
            className="mt-8 bg-[#FF0080] border border-[#FF0080] text-white text-center uppercase tracking-widest text-sm px-8 py-3.5 hover:bg-white hover:text-[#FF0080] transition-colors duration-300"
            style={mirloanne}
          >
            Voir les {enRayon.length} articles
          </a>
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

      {/* Introduction */}
      <article className="bg-[#f5f0e8] px-6 md:px-16 py-12">
        <div className="max-w-3xl mx-auto space-y-10">
          {rubrique.sections.map((s) => (
            <section key={s.titre}>
              <h2 className="text-gray-900 uppercase tracking-widest text-lg md:text-xl mb-4" style={mirloanne}>
                {stripAccents(s.titre)}
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed" style={cormorant}>
                {s.paragraphes.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          {marques.length > 0 && (
            <p className="text-gray-600 text-base" style={cormorant}>
              Marques en rayon : {marques.join(", ")}.
            </p>
          )}
        </div>
      </article>

      <ShopCatalogue
        initialCategory={rubrique.univers}
        products={toCatalogueProduct(products)}
        categories={categories}
        defiler={false}
      />

      {/* Questions */}
      <section className="bg-[#f5f0e8] px-6 md:px-16 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-gray-900 uppercase tracking-widest text-xl md:text-2xl mb-8" style={mirloanne}>
            Questions frequentes
          </h2>
          <div className="space-y-8">
            {rubrique.questions.map((q) => (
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

      {/* Autres rubriques du shop */}
      <section className="bg-gray-950 px-6 md:px-16 py-14">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#FF0080] uppercase tracking-widest text-xs mb-6" style={mirloanne}>
            Les autres rayons
          </p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {[
              ...autres.map((r) => ({ href: `/shop/${r.univers}`, label: r.titre })),
              { href: "/shop", label: "Tout le surf shop" },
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
