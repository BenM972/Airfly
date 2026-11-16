import PageRubriqueShop, { metadataRubrique } from "@/components/shop/PageRubriqueShop";
import { trouverRubrique } from "@/data/rubriques-shop";

const rubrique = trouverRubrique("materiel")!;

export const metadata = metadataRubrique(rubrique);

// Comme /shop : rendue a la demande, jamais au build. Les appels WooCommerce
// restent mis en cache cinq minutes ; le build n'y touche pas (voir [slug]).
export const dynamic = "force-dynamic";

export default function Page() {
  return <PageRubriqueShop rubrique={rubrique} />;
}
