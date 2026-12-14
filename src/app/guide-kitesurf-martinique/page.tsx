import PageGlisseVue, { metadataGlisse } from "@/components/glisse/PageGlisseVue";
import { pageGlisse } from "@/data/pages-glisse";

const page = pageGlisse("guide-kitesurf-martinique")!;

export const metadata = metadataGlisse(page);

// Meme cadence que /ecole : la page lit tarifs.ts, revalide toutes les heures.
export const revalidate = 3600;

export default function Page() {
  return <PageGlisseVue page={page} />;
}
