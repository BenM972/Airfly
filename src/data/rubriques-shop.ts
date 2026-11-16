import type { Univers } from "@/lib/shop-categories";
import type { Question, Section } from "./pages-glisse";

/**
 * Pages rubrique du shop (/shop/occasion, /shop/materiel, /shop/textile).
 *
 * Pourquoi ces pages. Les onglets du catalogue vivaient sous /shop?cat=, dont
 * le canonical pointe vers /shop : aucune rubrique ne pouvait se classer seule
 * sur "kitesurf occasion martinique" ou "salty crew martinique" (audit du
 * 12/11/2026, constat 12).
 *
 * Soins solaires n'a pas de page : deux produits ne font pas une page, Google
 * la jugerait mince. L'onglet reste accessible depuis /shop.
 *
 * Meme regle de redaction que pages-glisse.ts : rien n'est invente. Les
 * marques ne sont pas ecrites ici, la page les deduit des produits en rayon ;
 * les prix non plus, la grille les lit dans WooCommerce.
 */

export type RubriqueShop = {
  univers: Univers;
  /** Balise <title>, sans le suffixe " — Airfly Martinique" du gabarit. */
  titre: string;
  description: string;
  /** Titre principal. Rendu en Mirloanne : sans accents. */
  h1: string;
  /** Nom court, pour le fil d'Ariane et les liens entre rubriques. */
  nom: string;
  accroche: string;
  image: string;
  alt: string;
  sections: Section[];
  questions: Question[];
};

const RETRAIT: Question = {
  question: "Comment acheter un article du shop ?",
  reponse:
    "Ajoutez l'article au panier et indiquez la date et le créneau où vous passerez le chercher. Il n'y a aucun prépaiement : nous vous confirmons la disponibilité, puis vous réglez au retrait, à la boutique de Pointe Faula au Vauclin.",
};

export const rubriquesShop: RubriqueShop[] = [
  {
    univers: "occasion",
    titre: "Kitesurf et wingfoil d'occasion en Martinique",
    description:
      "Ailes de kitesurf et matériel d'occasion chez Airfly au Vauclin : le matériel de l'école revendu et des fins de série. Prix affichés, retrait sans prépaiement.",
    h1: "Kitesurf d'occasion en Martinique",
    nom: "Occasion",
    accroche: "Le matériel de l'école revendu et des fins de série, à retirer sur le spot de Pointe Faula.",
    image: "/hero_materiel.jpg",
    alt: "Matériel de kitesurf au surf shop Airfly, Pointe Faula, Martinique",
    sections: [
      {
        titre: "Le materiel de l'ecole, revendu",
        paragraphes: [
          "Le matériel d'occasion d'Airfly est celui de l'école : des ailes qui ont servi aux cours et à la location sur le spot de Pointe Faula, revendues quand l'école renouvelle son parc. La rubrique accueille aussi des fins de série. Chaque pièce est unique : la fiche donne le modèle, l'année, la taille et le prix.",
          "Acheter d'occasion sur l'île évite les frais et les délais d'envoi depuis la métropole, et vous voyez l'aile avant de la payer. Les pièces qui n'ont pas encore de photo sur le site sont signalées : les photos s'envoient sur demande par WhatsApp.",
        ],
      },
      {
        titre: "Essayer avant d'acheter",
        paragraphes: [
          "Vous hésitez sur une taille ? Le même type de matériel se loue à l'école, à la demi-journée, à la journée ou à la semaine. C'est le moyen le plus simple de savoir ce qui vous convient avant d'investir.",
        ],
      },
    ],
    questions: [
      RETRAIT,
      {
        question: "Peut-on voir le matériel d'occasion avant de l'acheter ?",
        reponse:
          "Oui. Le retrait se fait à la boutique de Pointe Faula, et rien n'est payé à l'avance : vous voyez la pièce avant de la régler. Pour une pièce sans photo sur le site, demandez les photos par WhatsApp.",
      },
    ],
  },
  {
    univers: "materiel",
    titre: "Matériel de kitesurf et wingfoil en Martinique",
    description:
      "Ailes de kitesurf, wings, planches, foils, harnais et accessoires au surf shop Airfly, Pointe Faula au Vauclin. Prix affichés, retrait en boutique sans prépaiement.",
    h1: "Materiel de kitesurf et wingfoil",
    nom: "Matériel",
    accroche: "Ailes, planches, foils, harnais et accessoires, choisis par une école qui navigue tous les jours.",
    image: "/hero_materiel.jpg",
    alt: "Matériel de kitesurf et wingfoil au surf shop Airfly, Pointe Faula, Martinique",
    sections: [
      {
        titre: "Du materiel choisi par l'ecole",
        paragraphes: [
          "Le surf shop Airfly est installé sur la plage de Pointe Faula, au Vauclin, à côté de l'école. Le matériel en rayon est celui que l'école connaît : ailes de kitesurf, wings, planches de kite et de foil, foils, harnais, barres, leashes et pompes.",
          "Pour le kitesurf comme pour le wingfoil, le bon choix dépend de votre gabarit, de votre niveau et du vent que vous visez. L'équipe vous conseille en boutique, et une partie du matériel se loue sur le spot pour l'essayer avant de l'acheter.",
        ],
      },
      {
        titre: "Occasion et location",
        paragraphes: [
          "Le matériel de l'école revendu et les fins de série ont leur propre rubrique, l'occasion. Et pour une semaine de vacances, la location évite de voyager avec son matériel.",
        ],
      },
    ],
    questions: [
      RETRAIT,
      {
        question: "Un article n'est pas en ligne : pouvez-vous l'avoir ?",
        reponse:
          "Le site ne montre pas tout le stock de la boutique. Contactez l'équipe par téléphone ou WhatsApp, ou passez au shop de Pointe Faula.",
      },
    ],
  },
  {
    univers: "textile",
    titre: "Textile surf et Salty Crew en Martinique",
    description:
      "T-shirts, lycras, boardshorts, hoodies et casquettes de glisse au surf shop Airfly, Pointe Faula au Vauclin : Salty Crew et la collection Airfly. Retrait en boutique.",
    h1: "Textile de glisse en Martinique",
    nom: "Textile",
    accroche: "Lycras, boardshorts, t-shirts et casquettes, pour l'eau comme pour la plage.",
    image: "/hero_textile.jpg",
    alt: "Textile de glisse au surf shop Airfly, Pointe Faula, Martinique",
    sections: [
      {
        titre: "Pour l'eau et pour la plage",
        paragraphes: [
          "La rubrique textile du surf shop Airfly réunit ce qui se porte au bord de l'eau en Martinique : lycras pour se protéger du soleil sur l'eau, boardshorts, t-shirts, débardeurs, hoodies, casquettes et chapeaux, pour homme, femme et enfant.",
          "On y trouve notamment Salty Crew, marque de vêtements née dans l'univers de la pêche et du surf, et la collection Airfly aux couleurs de l'école.",
        ],
      },
    ],
    questions: [
      RETRAIT,
      {
        question: "Comment choisir sa taille ?",
        reponse:
          "Chaque fiche indique les tailles disponibles. En cas de doute, l'équipe vous conseille en boutique, où vous pouvez essayer avant de régler.",
      },
    ],
  },
];

export function trouverRubrique(univers: string): RubriqueShop | undefined {
  return rubriquesShop.find((r) => r.univers === univers);
}
