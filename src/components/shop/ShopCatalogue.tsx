"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ShopProductCard from "./ShopProductCard";
import OccasionTable from "./OccasionTable";
import Link from "next/link";
import type { WCCategory, WCProduct } from "@/lib/woocommerce";
import { CATEGORY_MAP, SLUG_OCCASION, UNIVERS, estOccasion, type Univers } from "@/lib/shop-categories";

// Reexport pour les composants qui importaient ces types d'ici
export type { WCCategory, WCProduct, WCVariation } from "@/lib/woocommerce";

type Category = Univers;

function decodeHTML(str: string) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
}

const GENRE_SLUGS = ["homme", "femme"];
type Genre = "homme" | "femme" | null;

// Catégories intermédiaires (groupes) dans l'arborescence matériel
const GROUP_SLUGS = ["kitesurf", "kite-wing-foil"];

type Props = {
  initialCategory: Category | null;
  /** Charges cote serveur : la grille est ainsi presente dans le HTML initial. */
  products: WCProduct[];
  categories: WCCategory[];
  /**
   * Defile jusqu'au catalogue a l'arrivee. Vrai sur /shop?cat=, ou l'onglet
   * choisi est sous l'entree en deux panneaux ; faux sur une page rubrique,
   * dont le texte d'introduction doit rester visible.
   */
  defiler?: boolean;
};

export default function ShopCatalogue({ initialCategory, products, categories, defiler = true }: Props) {
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory ?? "textile");
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [activeGenre, setActiveGenre] = useState<Genre>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
      setActiveSub(null);
      if (defiler) ref.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialCategory, defiler]);

  const slugs = CATEGORY_MAP[activeCategory];

  // Occasion n'a pas de sous-categories propres : ses filtres sont les
  // categories techniques des pieces presentes (Ailes, Foils...). Elles sont
  // deduites des produits, pour ne jamais proposer un filtre vide.
  const slugsOccasion = new Set(
    products.filter(estOccasion).flatMap((p) => p.categories.map((c) => c.slug))
  );
  const estFiltreOccasion = (slug: string) =>
    slugsOccasion.has(slug) &&
    slug !== SLUG_OCCASION &&
    !(UNIVERS as readonly string[]).includes(slug) &&
    slug !== "soins-solaires" &&
    !GROUP_SLUGS.includes(slug) &&
    !GENRE_SLUGS.includes(slug);

  // Catégories visibles pour l'univers actif (hors racine textile/materiel)
  const visibleCats = categories.filter((c) =>
    activeCategory === "occasion"
      ? estFiltreOccasion(c.slug)
      : slugs.includes(c.slug) && c.slug !== activeCategory
  );

  // Groupes de premier niveau (kitesurf, kite-wing-foil pour matériel — rien pour textile)
  const groups = visibleCats.filter((c) => GROUP_SLUGS.includes(c.slug));

  // Renvoie les enfants d'un groupe (par parent id)
  const childrenOf = (parentId: number) =>
    visibleCats.filter((c) => c.parent === parentId && !GROUP_SLUGS.includes(c.slug));

  // Pour textile : toutes les sous-cats directement (hors genre homme/femme)
  const directCats = visibleCats.filter((c) => !GROUP_SLUGS.includes(c.slug) && !GENRE_SLUGS.includes(c.slug) && groups.length === 0);

  // Catégories genre pour la sidebar (hors filtres principaux)
  const genreCats = categories.filter((c) => GENRE_SLUGS.includes(c.slug));

  // Correspondance d'un produit avec les filtres actifs.
  //
  // Extraite en predicat parce que la grille ne rend plus seulement les
  // produits correspondants : elle les rend TOUS et masque les autres.
  const correspond = (p: WCProduct) => {
    const catSlugs = p.categories.map((c) => c.slug);
    const inUniverse = catSlugs.some((s) => slugs.includes(s));
    if (!inUniverse) return false;
    if (activeGenre && !catSlugs.includes(activeGenre)) return false;
    if (activeSub) return catSlugs.includes(activeSub);
    return true;
  };

  const filtered = products.filter(correspond);

  // Rang parmi les produits VISIBLES, pour ne prioriser que les premieres
  // images reellement affichees. Le rang dans la liste complete n'aurait aucun
  // sens : la carte numero 3 du DOM peut etre la 40e visible.
  const rangVisible = new Map<number, number>();
  filtered.forEach((p, i) => rangVisible.set(p.id, i));

  const switchCategory = (cat: Category) => {
    setActiveCategory(cat);
    setActiveSub(null);
    setActiveGenre(null);
  };

  const navButtonClass = (slug: string | null) =>
    `text-left transition-colors duration-200 ${
      activeSub === slug
        ? "text-[#FF0080]"
        : "text-gray-500 hover:text-gray-900"
    }`;

  return (
    <section id="catalogue" ref={ref} className="bg-white py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Toggle Textile / Matériel / Soins / Occasion.
            Quatre onglets en px-10 debordaient d'un ecran de telephone :
            marges reduites sous md, et retour a la ligne en dernier recours. */}
        <div className="flex flex-wrap justify-center gap-0 mb-12">
          {UNIVERS.map((cat) => (
            <button
              key={cat}
              onClick={() => switchCategory(cat)}
              className={`uppercase tracking-widest text-xs md:text-sm px-3 md:px-10 py-3 border transition-colors duration-300 ${
                activeCategory === cat
                  ? "bg-gray-900 border-gray-900 text-white"
                  : "border-gray-300 text-gray-400 hover:border-gray-600 hover:text-gray-700"
              }`}
              style={{ fontFamily: "Mirloanne, serif" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bouton filtres mobile — hors du flex layout */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setFilterOpen(true)}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 border border-gray-200 px-4 py-2 hover:border-gray-900 hover:text-gray-900 transition-colors duration-200"
            style={{ fontFamily: "Mirloanne, serif" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
            </svg>
            Filtrer
            {(activeSub || activeGenre) && <span className="w-1.5 h-1.5 bg-[#FF0080] rounded-full" />}
          </button>
        </div>

        {/* Layout sidebar + grille */}
        <div className="flex gap-12">

          {/* Sidebar */}
          <AnimatePresence mode="wait">
            <motion.aside
              key={activeCategory}
              className="hidden md:block w-48 shrink-0"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Tout */}
              <button
                onClick={() => setActiveSub(null)}
                className={`${navButtonClass(null)} uppercase tracking-widest text-xs mb-5 block`}
                style={{ fontFamily: "Mirloanne, serif" }}
              >
                Tout
              </button>

              {/* Toggle Homme / Femme (textile uniquement) */}
              {activeCategory === "textile" && genreCats.length > 0 && (
                <div className="flex mb-5 border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => setActiveGenre(null)}
                    className={`flex-1 text-xs uppercase tracking-widest py-1.5 transition-colors duration-200 ${activeGenre === null ? "bg-gray-900 text-white" : "text-gray-400 hover:text-gray-700"}`}
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    Tous
                  </button>
                  {genreCats.map((g) => (
                    <button
                      key={g.slug}
                      onClick={() => setActiveGenre(activeGenre === g.slug ? null : g.slug as Genre)}
                      className={`flex-1 text-xs uppercase tracking-widest py-1.5 border-l border-gray-200 transition-colors duration-200 ${activeGenre === g.slug ? "bg-gray-900 text-white" : "text-gray-400 hover:text-gray-700"}`}
                      style={{ fontFamily: "Mirloanne, serif" }}
                    >
                      {decodeHTML(g.name)}
                    </button>
                  ))}
                </div>
              )}

              {/* Textile : liste plate */}
              {directCats.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveSub(cat.slug === activeSub ? null : cat.slug)}
                  className={`${navButtonClass(cat.slug)} text-sm block mb-3`}
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {decodeHTML(cat.name)}
                </button>
              ))}

              {/* Matériel : groupes avec enfants */}
              {groups.map((group) => (
                <div key={group.id} className="mb-5">
                  <p
                    className="uppercase tracking-widest text-xs text-gray-900 mb-2"
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    {decodeHTML(group.name)}
                  </p>
                  {childrenOf(group.id).map((child) => (
                    <button
                      key={child.id}
                      onClick={() => setActiveSub(child.slug === activeSub ? null : child.slug)}
                      className={`${navButtonClass(child.slug)} text-sm block mb-2 pl-3 border-l border-gray-200`}
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {decodeHTML(child.name)}
                    </button>
                  ))}
                </div>
              ))}
            </motion.aside>
          </AnimatePresence>

          {/* Grille produits */}
          <div className="flex-1">
            {/* Les 56 produits sont montes dans le DOM, les non-correspondants
                masques par l'attribut `hidden`.
       
                Auparavant seuls les produits du filtre actif etaient rendus.
                Le filtre par defaut etant "textile", la page ne liait que
                27 fiches sur 56 — mesure du 9 septembre 2026, dans le HTML
                servi comme dans le DOM rendu. Les 29 autres, tout le materiel
                technique, n'avaient aucun lien entrant depuis la page
                catalogue et n'etaient atteignables que par le sitemap. Trois
                des huit fiches inspectees dans Search Console etaient alors
                "inconnues de Google".
       
                Le fondu au changement de categorie est perdu : `display: none`
                interrompt toute transition. Meme arbitrage que pour les
                onglets de /ecole, et pour la meme raison — un effet de
                transition ne vaut pas la moitie du catalogue. */}
            {/* Occasion se lit en tableau. La grille reste montee mais masquee :
                ses liens vers les fiches demeurent dans le HTML servi, pour
                la meme raison que ci-dessus. */}
            {/* Le materiel s'achete ici, mais il se loue aussi a l'ecole :
                l'essayer avant de l'acheter est un argument de vente. */}
            {(activeCategory === "materiel" || activeCategory === "occasion") && (
              <Link
                href="/location-kitesurf-wingfoil-martinique"
                className="group mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#FF0080]/30 bg-[#FF0080]/5 px-5 py-4 hover:border-[#FF0080] transition-colors duration-300"
              >
                <span className="text-gray-800 text-base" style={{ fontFamily: "var(--font-cormorant)" }}>
                  Envie d&apos;essayer avant d&apos;acheter ? Aile, planche, foil et wing se louent aussi sur le spot.
                </span>
                <span
                  className="text-[#FF0080] uppercase tracking-widest text-xs whitespace-nowrap group-hover:translate-x-1 transition-transform duration-300"
                  style={{ fontFamily: "Mirloanne, serif" }}
                >
                  Voir la location →
                </span>
              </Link>
            )}
            {activeCategory === "occasion" && filtered.length > 0 && (
              <OccasionTable products={filtered} />
            )}
            <div
              className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12"
              hidden={activeCategory === "occasion"}
            >
              {products.map((product) => {
                const visible = correspond(product);
                return (
                  <ShopProductCard
                    key={product.id}
                    product={product}
                    index={rangVisible.get(product.id) ?? 0}
                    hidden={!visible}
                    // Seules les premieres images reellement affichees sont
                    // priorisees : precharger une image masquee gaspillerait la
                    // bande passante que l'on cherche justement a economiser.
                    priority={visible && (rangVisible.get(product.id) ?? 99) < 3}
                  />
                );
              })}
            </div>

            {filtered.length === 0 && (
              <p className="text-gray-400 py-24" style={{ fontFamily: "var(--font-cormorant)" }}>
                Les produits de cette categorie seront bientot ajoutes. Si vous avez une demande urgente, n&apos;hesitez pas a nous contacter ou a passer au shop.
              </p>
            )}
          </div>

        </div>
      </div>

      {/* Drawer filtres mobile */}
      <AnimatePresence>
        {filterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-[80] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-[90] bg-white px-6 pt-6 pb-10 md:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              {/* Handle */}
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-6" />

              <div className="flex items-center justify-between mb-6">
                <p className="text-xs uppercase tracking-widest text-gray-900" style={{ fontFamily: "Mirloanne, serif" }}>Filtres</p>
                {activeSub && (
                  <button
                    onClick={() => { setActiveSub(null); setActiveGenre(null); setFilterOpen(false); }}
                    className="text-xs text-[#FF0080] uppercase tracking-widest"
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    Reinitialiser
                  </button>
                )}
              </div>

              {/* Tout */}
              <button
                onClick={() => { setActiveSub(null); setFilterOpen(false); }}
                className={`block w-full text-left py-3 border-b border-gray-100 text-sm uppercase tracking-widest transition-colors duration-200 ${activeSub === null ? "text-[#FF0080]" : "text-gray-500"}`}
                style={{ fontFamily: "Mirloanne, serif" }}
              >
                Tout
              </button>

              {/* Toggle Homme / Femme mobile (textile uniquement) */}
              {activeCategory === "textile" && genreCats.length > 0 && (
                <div className="flex my-4 border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => setActiveGenre(null)}
                    className={`flex-1 text-xs uppercase tracking-widest py-2.5 transition-colors duration-200 ${activeGenre === null ? "bg-gray-900 text-white" : "text-gray-400"}`}
                    style={{ fontFamily: "Mirloanne, serif" }}
                  >
                    Tous
                  </button>
                  {genreCats.map((g) => (
                    <button
                      key={g.slug}
                      onClick={() => setActiveGenre(activeGenre === g.slug ? null : g.slug as Genre)}
                      className={`flex-1 text-xs uppercase tracking-widest py-2.5 border-l border-gray-200 transition-colors duration-200 ${activeGenre === g.slug ? "bg-gray-900 text-white" : "text-gray-400"}`}
                      style={{ fontFamily: "Mirloanne, serif" }}
                    >
                      {decodeHTML(g.name)}
                    </button>
                  ))}
                </div>
              )}

              {/* Textile : liste plate */}
              {directCats.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveSub(cat.slug === activeSub ? null : cat.slug); setFilterOpen(false); }}
                  className={`block w-full text-left py-3 border-b border-gray-100 transition-colors duration-200 ${activeSub === cat.slug ? "text-[#FF0080]" : "text-gray-500"}`}
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "1rem" }}
                >
                  {decodeHTML(cat.name)}
                </button>
              ))}

              {/* Matériel : groupes */}
              {groups.map((group) => (
                <div key={group.id}>
                  <p className="py-3 border-b border-gray-100 text-xs uppercase tracking-widest text-gray-900" style={{ fontFamily: "Mirloanne, serif" }}>
                    {decodeHTML(group.name)}
                  </p>
                  {childrenOf(group.id).map((child) => (
                    <button
                      key={child.id}
                      onClick={() => { setActiveSub(child.slug === activeSub ? null : child.slug); setFilterOpen(false); }}
                      className={`block w-full text-left py-3 pl-4 border-b border-gray-100 transition-colors duration-200 ${activeSub === child.slug ? "text-[#FF0080]" : "text-gray-500"}`}
                      style={{ fontFamily: "var(--font-cormorant)", fontSize: "1rem" }}
                    >
                      {decodeHTML(child.name)}
                    </button>
                  ))}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
}
