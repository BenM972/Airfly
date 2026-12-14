import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AnnonceBandeau from "@/components/AnnonceBandeau";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/shop/CartDrawer";
import DefilementVersAncre from "@/components/DefilementVersAncre";
import { annonce } from "@/data/annonce";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://airfly972.com";

// Le sujet d'abord, la marque ensuite : le site est deja 1er sur son nom et
// autour de la 11e place sur "kitesurf martinique" (Search Console, 14/12/2026).
const TITLE = "École de kitesurf et wingfoil en Martinique — Airfly";
const DESCRIPTION =
  "École de glisse et surf shop à Pointe Faula, Le Vauclin (Martinique). Cours de kitesurf, wingfoil et kitefoil avec moniteurs diplômés, matériel et textile en boutique.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    // Tiret et non pipe : plusieurs noms de produits WooCommerce contiennent
    // deja un "|" ("Harnais Apex 2025 | Ion"), ce qui donnait un double separateur.
    template: "%s — Airfly Martinique",
  },
  description: DESCRIPTION,
  applicationName: "Airfly",
  // Pas de canonical ici : pose au niveau du gabarit, il etait herite par
  // toute page qui n'en declarait pas — dont la 404, qui designait ainsi
  // l'accueil comme sa version de reference. Chaque page declare la sienne.
  icons: { icon: "/logo-airfly.webp" },
  // Jeton de validation Search Console, pose seulement s'il est fourni.
  // Utile pour une propriete de type "prefixe d'URL" ; une propriete "Domaine",
  // qui couvre l'apex, le www, le http et le https d'un coup, se valide par un
  // enregistrement DNS TXT et n'a pas besoin de cette balise.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Airfly",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/hero_ecole.jpg", width: 1200, height: 630, alt: "Airfly, école de glisse à Pointe Faula, Martinique" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/hero_ecole.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // --h-annonce commande a la fois le decalage de la navbar et celui des
    // ancres. La faire decouler de la presence reelle du bandeau evite le vide
    // de 36 px qui subsistait quand on retirait l'annonce sans y penser.
    <html
      lang="fr"
      className={cormorant.variable}
      style={{ "--h-annonce": annonce ? "36px" : "0px" } as React.CSSProperties}
    >
      <head>
        {/* Mirloanne porte tous les titres : la precharger evite le saut de
            rendu que provoquait sa decouverte tardive via la feuille de style. */}
        <link rel="preload" href="/Mirloanne.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <CartProvider>
          <DefilementVersAncre />
          <Preloader />
          <AnnonceBandeau />
          <Navbar />
          <CartDrawer />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
