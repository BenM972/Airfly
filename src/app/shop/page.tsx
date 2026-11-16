import type { Metadata } from "next";
import { getCategories, getProducts, toCatalogueProduct } from "@/lib/woocommerce";
import ShopClient from "@/components/shop/ShopClient";
import JsonLd from "@/components/JsonLd";
import { shopCollectionSchema } from "@/lib/schema";
import { lireUnivers, type Univers } from "@/lib/shop-categories";
import { rubriquesShop, trouverRubrique } from "@/data/rubriques-shop";
import Link from "next/link";

const CAT_LABELS: Record<Univers, { title: string; description: string }> = {
  textile: {
    title: "Textile — T-shirts, hoodies et lycras de glisse",
    description:
      "Textile surf et glisse chez Airfly, Pointe Faula au Vauclin : t-shirts, hoodies, shorts, lycras et casquettes. Retrait en boutique en Martinique.",
  },
  materiel: {
    title: "Matériel — Kitesurf, wingfoil et accessoires",
    description:
      "Matériel de kitesurf et de wingfoil chez Airfly, Pointe Faula au Vauclin : ailes, planches, foils, harnais et accessoires. Retrait en boutique en Martinique.",
  },
  soins: {
    title: "Soins solaires — Protection pour les sports nautiques",
    description:
      "Sticks et soins solaires adaptés aux sports de glisse, sélectionnés par Airfly au Vauclin, Martinique. Retrait en boutique à Pointe Faula.",
  },
  occasion: {
    title: "Kitesurf et wingfoil d'occasion",
    description:
      "Kitesurf et wingfoil d'occasion chez Airfly, Pointe Faula au Vauclin : le matériel de l'école revendu et des fins de série. Retrait en boutique en Martinique.",
  },
};

type Props = { searchParams: Promise<{ cat?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { cat } = await searchParams;
  const category = lireUnivers(cat);

  const copy = category
    ? CAT_LABELS[category]
    : {
        // "Shop — " etait redondant avec "Surf shop", et "en Martinique"
        // avec le suffixe du template : 74 caracteres servis, tronques a 60.
        title: "Surf shop kitesurf & wingfoil",
        description:
          "Le surf shop Airfly à Pointe Faula, Le Vauclin : matériel de kitesurf et wingfoil, textile de glisse et soins solaires. Retrait en boutique, sans prépaiement.",
      };

  return {
    title: copy.title,
    description: copy.description,
    // ?cat=occasion, materiel et textile designent leur page rubrique, seule a
    // indexer pour ces requetes ; les autres variantes pointent vers /shop.
    alternates: { canonical: category && trouverRubrique(category) ? `/shop/${category}` : "/shop" },
    // `images` est indispensable : Next fusionne `openGraph` a plat, donc
    // definir l'objet ici effacait l'image heritee du layout.
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: "/shop",
      type: "website",
      images: [{ url: "/hero_materiel.jpg", width: 1200, height: 630, alt: "Surf shop Airfly, Pointe Faula, Martinique" }],
    },
  };
}

export default async function ShopPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const category = lireUnivers(cat);

  // Chargement cote serveur : la grille produits et ses liens internes sont
  // presents dans le HTML initial, la ou ils etaient invisibles auparavant.
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <JsonLd data={shopCollectionSchema(products)} />
      <ShopClient
      initialCategory={category}
      products={toCatalogueProduct(products)}
        categories={categories}
      />
      {/* Les onglets du catalogue sont des boutons : sans ces liens, Google
          n'atteindrait les pages rubrique que par le sitemap. */}
      <nav aria-label="Rayons du shop" className="bg-white px-6 md:px-16 pb-16">
        <ul className="max-w-7xl mx-auto flex flex-wrap gap-x-8 gap-y-2 border-t border-gray-100 pt-8">
          {rubriquesShop.map((r) => (
            <li key={r.univers}>
              <Link
                href={`/shop/${r.univers}`}
                className="inline-block py-2 text-gray-500 hover:text-[#FF0080] transition-colors duration-200 text-base"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {r.titre} →
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
